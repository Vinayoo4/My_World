import fs from 'fs';
import path from 'path';
import archiver from 'archiver';

export const createBackup = async (): Promise<string> => {
  return new Promise((resolve, reject) => {
    const backupDir = path.join(process.cwd(), 'backups');
    if (!fs.existsSync(backupDir)) {
      fs.mkdirSync(backupDir, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `backup-${timestamp}.zip`;
    const outputPath = path.join(backupDir, filename);

    const output = fs.createWriteStream(outputPath);
    const archive = archiver('zip', {
      zlib: { level: 9 }
    });

    output.on('close', () => resolve(filename));
    archive.on('error', (err) => reject(err));

    archive.pipe(output);
    const dataDir = path.join(process.cwd(), 'data');
    if (fs.existsSync(dataDir)) {
      archive.directory(dataDir, 'data');
    }
    archive.finalize();
  });
};
