import { Router } from 'express';
import AuditUniverseController from '../controllers/auditUniverseController';

const router = Router();
const auditUniverseController = new AuditUniverseController();

// Define routes for managing the audit universe
router.post('/', auditUniverseController.addAuditEntity);
router.get('/', auditUniverseController.getAuditEntities);
router.get('/:id', auditUniverseController.getAuditEntityById);
router.put('/:id', auditUniverseController.updateAuditEntity);
router.delete('/:id', auditUniverseController.deleteAuditEntity);

export default router;