import { JsonStorage } from '../storage/JsonStorage';

export const batchWrite = async <T extends { id: string; createdAt?: string; updatedAt?: string; _v?: number; deleted?: boolean }>(
  storage: JsonStorage<T>,
  records: (Partial<T> & { id: string })[]
) => {
  return storage.batchWrite(records);
};
