import { JsonStorage } from '../../core/storage/JsonStorage';
import { hashPassword, comparePassword, signToken, signRefreshToken, denylistToken, verifyRefreshToken } from '../../core/auth';
import { AppError } from '../../core/errors/AppError';
import { generateUuid } from '../../core/utils/uuid';

const userStorage = new JsonStorage<any>('users');

export const register = async (data: any) => {
  const existing = await userStorage.findWhere((u) => u.email === data.email);
  if (existing.length > 0) {
    throw new AppError('Email already in use', 400);
  }

  const hashedPassword = await hashPassword(data.password);

  const user = await userStorage.upsert({
    id: generateUuid(),
    email: data.email,
    username: data.username,
    password: hashedPassword,
    role: 'user', // Default role
  });

  const { password, ...userWithoutPassword } = user;
  return userWithoutPassword;
};

export const login = async (data: any) => {
  const users = await userStorage.findWhere((u) => u.email === data.email);
  if (users.length === 0) {
    throw new AppError('Invalid credentials', 401);
  }

  const user = users[0];
  const isValid = await comparePassword(data.password, user.password);
  if (!isValid) {
    throw new AppError('Invalid credentials', 401);
  }

  const payload = { userId: user.id, email: user.email, role: user.role };
  const token = signToken(payload);
  const refreshToken = signRefreshToken(payload);

  const { password, ...userWithoutPassword } = user;
  return { user: userWithoutPassword, token, refreshToken };
};

export const refresh = async (refreshToken: string) => {
  try {
    const decoded = await verifyRefreshToken(refreshToken);
    const payload = { userId: decoded.userId, email: decoded.email, role: decoded.role };
    const newToken = signToken(payload);
    return { token: newToken };
  } catch (error) {
    throw new AppError('Invalid refresh token', 401);
  }
};

export const logout = async (token: string) => {
  await denylistToken(token);
};
