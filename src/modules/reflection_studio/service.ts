import { JsonStorage } from '../../core/storage/JsonStorage';
import { AppError } from '../../core/errors/AppError';
import { generateUuid } from '../../core/utils/uuid';
import { paginate } from '../../core/utils/paginate';

const storage = new JsonStorage<any>('reflection_studio');

export const findAll = async (page: number, limit: number) => {
  const data = await storage.readAll();
  return paginate(data, page, limit);
};

export const findById = async (id: string) => {
  const item = await storage.findById(id);
  if (!item) throw new AppError('Not found', 404);
  return item;
};

export const create = async (data: any) => {
  return storage.upsert({
    id: generateUuid(),
    ...data,
  });
};

export const update = async (id: string, data: any) => {
  const item = await storage.findById(id);
  if (!item) throw new AppError('Not found', 404);
  return storage.upsert({ ...item, ...data });
};

export const remove = async (id: string) => {
  const success = await storage.delete(id);
  if (!success) throw new AppError('Not found', 404);
};
