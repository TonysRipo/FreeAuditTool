import { Router } from 'express';
import WorkpaperController from '../controllers/workpaperController';

const router = Router();
const workpaperController = new WorkpaperController();

// Define routes for workpapers
router.post('/', workpaperController.createWorkpaper);
router.get('/', workpaperController.getAllWorkpapers);
router.get('/:id', workpaperController.getWorkpaperById);
router.put('/:id', workpaperController.updateWorkpaper);
router.delete('/:id', workpaperController.deleteWorkpaper);

export default router;