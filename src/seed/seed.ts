import fs from 'fs/promises';
import path from 'path';
import { JsonStorage } from '../core/storage/JsonStorage';
import { hashPassword } from '../core/auth';
import { generateUuid } from '../core/utils/uuid';
import { logger } from '../core/logger/logger';

const runSeed = async () => {
  const seedFlagPath = path.join(process.cwd(), 'data', '.seeded');

  try {
    await fs.access(seedFlagPath);
    logger.info('Database already seeded. Skipping.');
    return;
  } catch (e) {
    // Flag doesn't exist, proceed
  }

  logger.info('Running seeders...');

  const userStorage = new JsonStorage<any>('users');
  const superadminEmail = 'superadmin@saltedhash.com';

  const existing = await userStorage.findWhere((u) => u.email === superadminEmail);
  if (existing.length === 0) {
    const hashedPassword = await hashPassword('SaltedHash@Master2026');
    await userStorage.upsert({
      id: generateUuid(),
      username: 'superadmin',
      email: superadminEmail,
      password: hashedPassword,
      role: 'superadmin',
      permissions: 'all',
      workspaces: 'all',
      apps: 'all'
    });
    logger.info('SUPERADMIN user seeded successfully.');
  }

  await fs.writeFile(seedFlagPath, new Date().toISOString(), 'utf8');
  logger.info('Seed process completed successfully.');
};

runSeed().catch((err) => {
  logger.error(`Seed failed: ${err.message}`);
  process.exit(1);
});
