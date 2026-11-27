import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';

export const readSnapshot = async (file: string): Promise<string | null> => {
  try {
    return await fs.readFile(file, 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
    throw error;
  }
};

export const revisionOf = (raw: string | null): string =>
  raw === null ? 'missing' : createHash('sha256').update(raw).digest('hex');

export class StoreConflict extends Error {}

export const replaceSnapshot = async (file: string, before: string | null, value: unknown): Promise<void> => {
  const temporary = `${file}.${randomUUID()}.tmp`;
  try {
    await fs.mkdir(path.dirname(file), { recursive: true, mode: 0o700 });
    await fs.writeFile(temporary, `${JSON.stringify(value, null, 2)}\n`, { encoding: 'utf8', mode: 0o600, flag: 'wx' });
    if (await readSnapshot(file) !== before) throw new StoreConflict('文件已在外部修改，请重新读取；原文件未覆盖。');
    await fs.rename(temporary, file);
  } finally {
    await fs.unlink(temporary).catch((error: NodeJS.ErrnoException) => {
      if (error.code !== 'ENOENT') throw error;
    });
  }
};
