import fs from 'fs/promises';
import path from 'path';

const domains = [
  "roles", "permissions", "orgs", "workspaces", "apps", "superadmin", "admin", "audit",
  "content", "drafts", "publishes", "assets", "media", "settings", "notifications", "analytics", "jarvis",
  "billing", "integrations", "webhooks", "agency", "clients", "campaigns", "reflection_studio", "sync", "slug",
  "triu", "community", "newsletters", "dental", "aurasnazz", "inspomoji", "vibe_resume",
  "devnote", "snap_code_shop", "twittable", "snippet_collector", "code_canvas", "flashfocus",
  "kanban", "productivity", "gardening", "meal_planning", "mindfulness", "ecowise", "hexcoaster",
  "code_space", "green_thumb", "blink_page", "emporium_vipani", "student_platform", "marketing_tools",
  "gst_billing", "crm", "erp", "pos"
];

const generateSchema = (domain: string) => `import { z } from 'zod';

export const ${domain}Schema = z.object({
  name: z.string().min(1).optional(),
});
`;

const generateService = (domain: string) => `import { JsonStorage } from '../../core/storage/JsonStorage';
import { AppError } from '../../core/errors/AppError';
import { generateUuid } from '../../core/utils/uuid';
import { paginate } from '../../core/utils/paginate';

const storage = new JsonStorage<any>('${domain}');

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
`;

const generateController = (domain: string) => `import { Request, Response, NextFunction } from 'express';
import * as service from './service';

export const getAll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const result = await service.findAll(page, limit);
    res.status(200).json({ status: 'success', data: result });
  } catch (error) {
    next(error);
  }
};

export const getOne = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const item = await service.findById(req.params.id);
    res.status(200).json({ status: 'success', data: item });
  } catch (error) {
    next(error);
  }
};

export const create = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const item = await service.create(req.body);
    res.status(201).json({ status: 'success', data: item });
  } catch (error) {
    next(error);
  }
};

export const update = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const item = await service.update(req.params.id, req.body);
    res.status(200).json({ status: 'success', data: item });
  } catch (error) {
    next(error);
  }
};

export const remove = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await service.remove(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
`;

const generateRoutes = (domain: string) => `import { Router } from 'express';
import * as controller from './controller';
import { inputSanitizer } from '../../core/middleware/inputSanitizer';
import { ${domain}Schema } from './schema';
import { authMiddleware } from '../../core/middleware/authMiddleware';

const router = Router();

router.use(authMiddleware);

router.get('/', controller.getAll);
router.get('/:id', controller.getOne);
router.post('/', inputSanitizer(${domain}Schema), controller.create);
router.patch('/:id', inputSanitizer(${domain}Schema), controller.update);
router.delete('/:id', controller.remove);

export default router;
`;

const run = async () => {
  for (const domain of domains) {
    const dir = path.join(process.cwd(), 'src', 'modules', domain);
    try {
      await fs.access(dir);
    } catch {
      await fs.mkdir(dir, { recursive: true });
    }

    await fs.writeFile(path.join(dir, 'schema.ts'), generateSchema(domain));
    await fs.writeFile(path.join(dir, 'service.ts'), generateService(domain));
    await fs.writeFile(path.join(dir, 'controller.ts'), generateController(domain));
    await fs.writeFile(path.join(dir, 'routes.ts'), generateRoutes(domain));
  }
  console.log('Modules scaffolded successfully.');
};

run().catch(console.error);
