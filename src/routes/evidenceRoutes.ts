import { Router } from 'express';
import EvidenceController from '../controllers/evidenceController';

const router = Router();
const evidenceController = new EvidenceController();

// Define routes for evidence management
router.post('/', evidenceController.storeEvidence);
router.get('/:id', evidenceController.getEvidence);
router.put('/:id', evidenceController.updateEvidence);
router.delete('/:id', evidenceController.deleteEvidence);

export default router;