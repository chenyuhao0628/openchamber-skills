import { GUEST_GENERATE_PROMPT_MAX } from '@openchamber/sdk';
import type { SkillView, TranslationEntry } from '../shared/types.ts';

export type TranslationInput = {
  id: string;
  name: string;
  description: string;
  hash?: string;
  requestToken?: string;
};

export type TranslationResult = {
  id: string;
  nameZh: string;
  descriptionZh: string;
};

export const TRANSLATION_SYSTEM = [
  '你是技术文档翻译。把输入的技能名称和描述翻译成简体中文。',
  '保留技能 ID、命令、文件路径、代码、产品名和技术专有名词，不要翻译代码块。',
  '不要添加解释、标题或 Markdown。',
  '只输出 JSON：{"items":[{"id":"原样 ID","nameZh":"中文名称","descriptionZh":"中文描述"}]}',
].join('');

export const buildTranslationPrompt = (items: TranslationInput[]): string => {
  const prompt = JSON.stringify(items.map((item) => ({ id: item.id, name: item.name, description: item.description,
    ...(item.hash ? { hash: item.hash } : {}), ...(item.requestToken ? { requestToken: item.requestToken } : {}) })));
  if (prompt.length > GUEST_GENERATE_PROMPT_MAX) throw new Error(`翻译输入超过 ${GUEST_GENERATE_PROMPT_MAX} 字符，未发送。`);
  return prompt;
};

export const translationBatches = <T extends TranslationInput>(items: T[]): T[][] => {
  const batches: T[][] = [];
  let batch: T[] = [];
  for (const item of items) {
    buildTranslationPrompt([item]);
    let fits = batch.length < 4;
    if (fits) {
      try { buildTranslationPrompt([...batch, item]); } catch { fits = false; }
    }
    if (!fits) { batches.push(batch); batch = []; }
    batch.push(item);
  }
  if (batch.length) batches.push(batch);
  return batches;
};

export const collectTranslationEntries = (prompt: string, text: string, skills: SkillView[]): Record<string, TranslationEntry> => {
  const requested = new Map<string, TranslationInput>();
  try {
    const items: unknown = JSON.parse(prompt);
    if (!Array.isArray(items)) return {};
    for (const item of items) {
      if (!item || typeof item !== 'object' || typeof item.id !== 'string' || typeof item.name !== 'string' ||
        typeof item.description !== 'string' || typeof item.hash !== 'string' || !item.hash ||
        typeof item.requestToken !== 'string' || !item.requestToken || requested.has(item.id)) return {};
      requested.set(item.id, item);
    }
  } catch { return {}; }
  const entries: Record<string, TranslationEntry> = {};
  for (const item of parseTranslationResponse(text)) {
    const original = requested.get(item.id);
    const skill = skills.find((skill) => skill.id === item.id);
    if (!original || !skill || original.name !== skill.name || original.description !== skill.description || original.hash !== skill.contentHash) continue;
    Object.defineProperty(entries, item.id, { value: { hash: original.hash, requestToken: original.requestToken,
      nameZh: item.nameZh, descriptionZh: item.descriptionZh, updatedAt: Date.now() }, enumerable: true, configurable: true });
  }
  return entries;
};

export const parseTranslationResponse = (text: string): TranslationResult[] => {
  const stripped = text.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
  const candidates: string[] = [stripped];
  const objStart = stripped.indexOf('{');
  const objEnd = stripped.lastIndexOf('}');
  const arrStart = stripped.indexOf('[');
  const arrEnd = stripped.lastIndexOf(']');
  if (arrStart >= 0 && arrEnd > arrStart && (objStart < 0 || arrStart < objStart)) {
    candidates.push(stripped.slice(arrStart, arrEnd + 1));
  }
  if (objStart >= 0 && objEnd > objStart) {
    candidates.push(stripped.slice(objStart, objEnd + 1));
  }
  if (arrStart >= 0 && arrEnd > arrStart && objStart >= 0 && arrStart > objStart) {
    candidates.push(stripped.slice(arrStart, arrEnd + 1));
  }
  let parsed: unknown;
  let ok = false;
  for (const candidate of candidates) {
    if (!candidate) continue;
    try {
      parsed = JSON.parse(candidate) as unknown;
      ok = true;
      break;
    } catch {
      // try next slice candidate
    }
  }
  if (!ok) return [];
  const record = parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
  const items = Array.isArray(parsed) ? parsed : Array.isArray(record?.items) ? record.items : [];
  const results: TranslationResult[] = [];
  for (const item of items) {
    if (!item || typeof item !== 'object') continue;
    const value = item as Record<string, unknown>;
    if (typeof value.id !== 'string' || !value.id || value.id.length > 128) continue;
    if (typeof value.nameZh !== 'string' || !value.nameZh.trim()) continue;
    if (typeof value.descriptionZh !== 'string') continue;
    results.push({
      id: value.id,
      nameZh: value.nameZh.trim().slice(0, 300),
      descriptionZh: value.descriptionZh.trim().slice(0, 8_000),
    });
  }
  return results;
};
