import path from 'node:path';
import { readSnapshot, replaceSnapshot, revisionOf, StoreConflict } from './store.ts';
import {
  GroupFileError,
  normalizeGroupsFile,
  type GroupsFile,
} from '../shared/groups.ts';

const DATA_DIR = ['.config', 'openchamber', 'skills-manager'] as const;
const GROUPS_FILE = 'groups.json';

export class GroupError extends Error {
  readonly code: string;
  readonly status: number;

  constructor(code: string, status: number, message: string) {
    super(message);
    this.name = 'GroupError';
    this.code = code;
    this.status = status;
  }
}

const defaults = (): GroupsFile => ({ version: 1, groups: [], revision: 'missing' });

const groupsFile = (home: string): string => path.join(home, ...DATA_DIR, GROUPS_FILE);

export const readGroups = async (home: string): Promise<GroupsFile> => {
  let raw: string | null;
  try {
    raw = await readSnapshot(groupsFile(home));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return defaults();
    throw new GroupError('read-error', 500, '无法读取分组配置，请检查文件权限。');
  }
  if (raw === null) return defaults();
  try {
    return { ...normalizeGroupsFile(JSON.parse(raw)), revision: revisionOf(raw) };
  } catch {
    throw new GroupError('invalid-groups', 500, '分组配置文件损坏；原文件未修改（~/.config/openchamber/skills-manager/groups.json）。');
  }
};

export const writeGroups = async (home: string, value: unknown): Promise<GroupsFile> => {
  let normalized: GroupsFile;
  try {
    normalized = normalizeGroupsFile(value);
  } catch (error) {
    if (error instanceof GroupFileError) {
      throw new GroupError('invalid-groups', 400, error.message);
    }
    throw new GroupError('invalid-groups', 400, '分组配置格式不正确。');
  }

  const file = groupsFile(home);
  try {
    const before = await readSnapshot(file);
    let currentRevision = 'missing';
    if (before !== null) {
      try {
        normalizeGroupsFile(JSON.parse(before));
        currentRevision = revisionOf(before);
      } catch {
        throw new GroupError('invalid-groups', 500, '分组配置文件损坏；原文件未修改（~/.config/openchamber/skills-manager/groups.json）。');
      }
    }
    const expected = (value as GroupsFile).revision ?? 'missing';
    if (expected !== currentRevision) {
      throw new StoreConflict('分组配置已变化，请重新读取；原文件未覆盖。');
    }
    await replaceSnapshot(file, before, normalized);
    return await readGroups(home);
  } catch (error) {
    if (error instanceof StoreConflict) throw new GroupError('conflict', 409, error.message);
    if (error instanceof GroupError) throw error;
    throw new GroupError('write-error', 500, '保存分组配置失败，请检查目录权限。');
  }
};
