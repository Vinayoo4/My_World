import { describe, it, expect, vi } from 'vitest';
import * as jarvisService from '../modules/jarvis/service';

vi.mock('../../core/storage/JsonStorage', () => {
  return {
    JsonStorage: vi.fn().mockImplementation(() => {
      return {
        readAll: vi.fn().mockResolvedValue([{ id: '1' }]),
      };
    }),
  };
});

describe('Jarvis Analytics', () => {
  it('getStats returns platform stats', async () => {
    const stats = await jarvisService.getStats();
    expect(stats).toHaveProperty('totalUsers');
    expect(stats).toHaveProperty('totalApps');
  });

  it('getForecast returns trend data', async () => {
    const forecast = await jarvisService.getForecast();
    expect(forecast).toHaveProperty('trend');
    expect(forecast).toHaveProperty('value');
  });
});
