import fs from 'fs/promises';
import path from 'path';
import { logger } from '../logger/logger';
import { generateTimestamps } from '../utils/timestamps';

interface BaseRecord {
  id: string;
  createdAt?: string;
  updatedAt?: string;
  _v?: number;
  deleted?: boolean;
}

export class JsonStorage<T extends BaseRecord> {
  private filePath: string;

  constructor(domain: string) {
    this.filePath = path.join(process.cwd(), 'data', domain, 'data.json');
  }

  private async ensureDir(): Promise<void> {
    const dir = path.dirname(this.filePath);
    try {
      await fs.access(dir);
    } catch {
      await fs.mkdir(dir, { recursive: true });
    }
  }

  private async writeAtomic(data: any): Promise<void> {
    await this.ensureDir();
    const tmpFile = `${this.filePath}.tmp.${Date.now()}`;
    await fs.writeFile(tmpFile, JSON.stringify(data, null, 2), 'utf8');
    await fs.rename(tmpFile, this.filePath);
  }

  public async readAll(): Promise<T[]> {
    try {
      await this.ensureDir();
      const content = await fs.readFile(this.filePath, 'utf8');
      return JSON.parse(content) as T[];
    } catch (error: any) {
      if (error.code === 'ENOENT') {
        return [];
      }
      throw error;
    }
  }

  public async findById(id: string): Promise<T | null> {
    const data = await this.readAll();
    return data.find((item) => item.id === id && !item.deleted) || null;
  }

  public async findWhere(predicate: (item: T) => boolean): Promise<T[]> {
    const data = await this.readAll();
    return data.filter((item) => !item.deleted && predicate(item));
  }

  public async findOneWhere(predicate: (item: T) => boolean): Promise<T | null> {
    const data = await this.readAll();
    return data.find((item) => !item.deleted && predicate(item)) || null;
  }

  public async upsert(record: Partial<T> & { id: string }): Promise<T> {
    const data = await this.readAll();
    const index = data.findIndex((item) => item.id === record.id);

    let updatedRecord: T;

    if (index >= 0) {
      updatedRecord = {
        ...data[index],
        ...record,
        updatedAt: new Date().toISOString(),
        _v: (data[index]._v || 0) + 1,
      } as T;
      data[index] = updatedRecord;
    } else {
      updatedRecord = {
        ...record,
        ...generateTimestamps(),
        _v: 1,
      } as T;
      data.push(updatedRecord);
    }

    await this.writeAtomic(data);
    return updatedRecord;
  }

  public async batchWrite(records: (Partial<T> & { id: string })[]): Promise<T[]> {
    const data = await this.readAll();
    const result: T[] = [];

    for (const record of records) {
      const index = data.findIndex((item) => item.id === record.id);

      let updatedRecord: T;
      if (index >= 0) {
        updatedRecord = {
          ...data[index],
          ...record,
          updatedAt: new Date().toISOString(),
          _v: (data[index]._v || 0) + 1,
        } as T;
        data[index] = updatedRecord;
      } else {
        updatedRecord = {
          ...record,
          ...generateTimestamps(),
          _v: 1,
        } as T;
        data.push(updatedRecord);
      }
      result.push(updatedRecord);
    }

    await this.writeAtomic(data);
    return result;
  }

  public async delete(id: string): Promise<boolean> {
    const data = await this.readAll();
    const index = data.findIndex((item) => item.id === id);

    if (index === -1) {
      return false;
    }

    data[index] = {
      ...data[index],
      deleted: true,
      updatedAt: new Date().toISOString(),
      _v: (data[index]._v || 0) + 1,
    } as T;

    await this.writeAtomic(data);
    return true;
  }
}
