import path from 'node:path';
import { randomUUID } from 'node:crypto';
import type { TranslationCache, TranslationEntry } from '../shared/types.ts';
import { scanSkills } from './skills.ts';
import { readSnapshot, replaceSnapshot, StoreConflict } from './store.ts';

const DATA_DIR = ['.config', 'openchamber', 'skills-manager'] as const;
const MAX_ENTRIES = 300;

export class TranslationError extends Error {
  readonly code: string;
  readonly status: number;

  constructor(code: string, status: number, message: string) {
    super(message);
    this.name = 'TranslationError';
    this.code = code;
    this.status = status;
  }
}

const empty = (): TranslationCache => ({ version: 1, locale: 'zh-CN', entries: {}, requests: {} });
const cacheFile = (home: string): string => path.join(home, ...DATA_DIR, 'translations.json');
const object = (value: unknown): value is Record<string, unknown> => Boolean(value && typeof value === 'object' && !Array.isArray(value));
const validId = (id: string): boolean => Boolean(id && id.length <= 128 && !['__proto__', 'constructor', 'prototype'].includes(id));

const validateEntry = (value: unknown): TranslationEntry => {
  if (!object(value) || typeof value.hash !== 'string' || !value.hash || value.hash.length > 128 ||
    typeof value.nameZh !== 'string' || !value.nameZh.trim() || value.nameZh.length > 300 ||
    typeof value.descriptionZh !== 'string' || value.descriptionZh.length > 8_000 ||
    typeof value.updatedAt !== 'number' || !Number.isFinite(value.updatedAt) ||
    (value.requestToken !== undefined && (typeof value.requestToken !== 'string' || value.requestToken.length > 128))) {
    throw new Error('invalid entry');
  }
  return { hash: value.hash, nameZh: value.nameZh.trim(), descriptionZh: value.descriptionZh.trim(), updatedAt: value.updatedAt,
    ...(typeof value.requestToken === 'string' ? { requestToken: value.requestToken } : {}) };
};

const parseCache = (raw: string | null): TranslationCache => {
  if (raw === null) return empty();
  try {
    const value: unknown = JSON.parse(raw);
    if (!object(value) || value.version !== 1 || value.locale !== 'zh-CN' || !object(value.entries) ||
      (value.requests !== undefined && !object(value.requests))) throw new Error('invalid cache');
    const entries: NonNullable<TranslationCache['entries']> = {};
    const requests: NonNullable<TranslationCache['requests']> = {};
    if (Object.keys(value.entries).length > MAX_ENTRIES || Object.keys(value.requests ?? {}).length > MAX_ENTRIES) throw new Error('too many entries');
    for (const [id, item] of Object.entries(value.entries)) {
      if (!validId(id)) throw new Error('invalid id');
      entries[id] = validateEntry(item);
    }
    for (const [id, item] of Object.entries(value.requests ?? {})) {
      if (!validId(id) || !object(item) || typeof item.hash !== 'string' || !item.hash || item.hash.length > 128 ||
        typeof item.token !== 'string' || !item.token || item.token.length > 128) throw new Error('invalid request');
      requests[id] = { hash: item.hash, token: item.token };
    }
    return { version: 1, locale: 'zh-CN', entries, requests };
  } catch {
    throw new TranslationError('invalid-cache', 500, '翻译缓存文件损坏；原文件未修改。');
  }
};

export const readTranslations = async (home: string): Promise<TranslationCache> => {
  try {
    return parseCache(await readSnapshot(cacheFile(home)));
  } catch (error) {
    if (error instanceof TranslationError) throw error;
    throw new TranslationError('read-error', 500, '无法读取翻译缓存，请检查文件权限。');
  }
};

const updateCache = async (home: string, update: (cache: TranslationCache) => Promise<void>): Promise<TranslationCache> => {
  try {
    const before = await readSnapshot(cacheFile(home));
    const cache = parseCache(before);
    await update(cache);
    if (Object.keys(cache.entries).length > MAX_ENTRIES || Object.keys(cache.requests ?? {}).length > MAX_ENTRIES) {
      throw new TranslationError('invalid-cache', 400, '翻译缓存条目过多。');
    }
    await replaceSnapshot(cacheFile(home), before, cache);
    return await readTranslations(home);
  } catch (error) {
    if (error instanceof StoreConflict) throw new TranslationError('conflict', 409, error.message);
    if (error instanceof TranslationError) throw error;
    throw new TranslationError('write-error', 500, '保存翻译缓存失败，请检查目录权限。');
  }
};

const pruneStaleCache = (cache: TranslationCache, liveIds: Set<string>, protectedIds: Set<string>): void => {
  if (cache.requests) {
    for (const id of Object.keys(cache.requests)) {
      if (!liveIds.has(id) && !protectedIds.has(id)) delete cache.requests[id];
    }
  }
  if (Object.keys(cache.entries).length > MAX_ENTRIES) {
    for (const id of Object.keys(cache.entries)) {
      if (!liveIds.has(id) && !protectedIds.has(id)) delete cache.entries[id];
    }
  }
  if (Object.keys(cache.entries).length > MAX_ENTRIES) {
    const evictable = Object.entries(cache.entries)
      .filter(([id]) => !protectedIds.has(id))
      .sort((a, b) => a[1].updatedAt - b[1].updatedAt);
    while (Object.keys(cache.entries).length > MAX_ENTRIES && evictable.length > 0) {
      const [victim] = evictable.shift()!;
      delete cache.entries[victim];
    }
  }
};

export const beginTranslations = async (home: string, items: unknown): Promise<TranslationCache> => {
  if (!Array.isArray(items) || !items.length || items.length > MAX_ENTRIES || items.some((item) =>
    !object(item) || typeof item.id !== 'string' || !validId(item.id) || typeof item.hash !== 'string')) {
    throw new TranslationError('invalid-request', 400, '翻译请求格式不正确。');
  }
  return updateCache(home, async (cache) => {
    const scan = await scanSkills(home);
    if (scan.root.error) throw new TranslationError('read-error', 409, scan.root.error);
    const liveIds = new Set(scan.skills.map((skill) => skill.id));
    const requestedIds = new Set((items as { id: string }[]).map((item) => item.id));
    for (const item of items as { id: string; hash: string }[]) {
      const skill = scan.skills.find((skill) => skill.id === item.id);
      if (!skill || !item.hash || skill.contentHash !== item.hash) throw new TranslationError('conflict', 409, '技能来源已变化，请重新扫描。');
      cache.requests![item.id] = { hash: item.hash, token: randomUUID() };
    }
    pruneStaleCache(cache, liveIds, requestedIds);
  });
};

export const writeTranslations = async (home: string, value: unknown): Promise<TranslationCache> => {
  if (!object(value) || value.version !== 1 || value.locale !== 'zh-CN' || !object(value.entries) || Object.keys(value.entries).length > MAX_ENTRIES) {
    throw new TranslationError('invalid-cache', 400, '翻译缓存格式不正确。');
  }
  const entries: Record<string, TranslationEntry> = {};
  try {
    for (const [id, item] of Object.entries(value.entries)) {
      if (!validId(id)) throw new Error('invalid id');
      const entry = validateEntry(item);
      if (!entry.requestToken) throw new Error('missing request token');
      entries[id] = entry;
    }
  } catch {
    throw new TranslationError('invalid-cache', 400, '译文缺少有效的请求版本，请重新翻译。');
  }
  return updateCache(home, async (cache) => {
    const scan = await scanSkills(home);
    if (scan.root.error) throw new TranslationError('read-error', 409, scan.root.error);
    const liveIds = new Set(scan.skills.map((skill) => skill.id));
    const incomingIds = new Set(Object.keys(entries));
    for (const [id, entry] of Object.entries(entries)) {
      const current = cache.requests?.[id];
      if (!current || current.token !== entry.requestToken || current.hash !== entry.hash ||
        scan.skills.find((skill) => skill.id === id)?.contentHash !== entry.hash ||
        cache.entries[id]?.requestToken === entry.requestToken) continue;
      cache.entries[id] = { ...entry, updatedAt: Date.now() };
    }
    pruneStaleCache(cache, liveIds, incomingIds);
  });
};
