import { describe, it, expect, vi } from 'vitest';
import * as adminService from '../modules/admin/service';
import fs from 'fs';

describe('Admin Backup', () => {
  it('createBackup returns a filename', async () => {
    const filename = await adminService.createBackup();
    expect(filename).toMatch(/^backup-.*\.zip$/);

    // Clean up
    if (fs.existsSync(`backups/${filename}`)) {
      fs.unlinkSync(`backups/${filename}`);
    }
  });
});
