import { JsonStorage } from '../../core/storage/JsonStorage';
import { hashPassword } from '../../core/auth';
import { AppError } from '../../core/errors/AppError';
import { generateUuid } from '../../core/utils/uuid';
import { paginate } from '../../core/utils/paginate';

const userStorage = new JsonStorage<any>('users');

export const findAll = async (page: number, limit: number) => {
  const users = await userStorage.readAll();
  const safeUsers = users.map(({ password, ...u }) => u);
  return paginate(safeUsers, page, limit);
};

export const findById = async (id: string) => {
  const user = await userStorage.findById(id);
  if (!user) throw new AppError('User not found', 404);
  const { password, ...safeUser } = user;
  return safeUser;
};

export const create = async (data: any) => {
  const existing = await userStorage.findWhere((u) => u.email === data.email);
  if (existing.length > 0) {
    throw new AppError('Email already in use', 400);
  }

  const hashedPassword = await hashPassword(data.password);

  const user = await userStorage.upsert({
    id: generateUuid(),
    ...data,
    password: hashedPassword,
    role: data.role || 'user',
  });

  const { password, ...safeUser } = user;
  return safeUser;
};

export const update = async (id: string, data: any) => {
  const user = await userStorage.findById(id);
  if (!user) throw new AppError('User not found', 404);

  const updatedUser = await userStorage.upsert({
    ...user,
    ...data,
  });

  const { password, ...safeUser } = updatedUser;
  return safeUser;
};

export const remove = async (id: string) => {
  const success = await userStorage.delete(id);
  if (!success) throw new AppError('User not found', 404);
};
