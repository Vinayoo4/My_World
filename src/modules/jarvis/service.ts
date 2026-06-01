import { JsonStorage } from '../../core/storage/JsonStorage';
import { cacheManager } from '../../core/utils/cacheManager';

export const getStats = async () => {
  const cached = cacheManager.get('jarvis_stats');
  if (cached) return cached;

  const userStorage = new JsonStorage<any>('users');
  const appStorage = new JsonStorage<any>('apps');

  const users = await userStorage.readAll();
  const apps = await appStorage.readAll();

  const stats = {
    totalUsers: users.length,
    totalApps: apps.length,
    totalContent: 0,
    totalEventsToday: 0
  };

  cacheManager.set('jarvis_stats', stats, 5 * 60 * 1000);
  return stats;
};

export const getForecast = async () => {
  const cached = cacheManager.get('jarvis_forecast');
  if (cached) return cached;

  const forecast = { trend: "up", value: 42 };

  cacheManager.set('jarvis_forecast', forecast, 5 * 60 * 1000);
  return forecast;
};

export const getHealth = async () => {
  return { status: 'healthy', domains: {} };
};
