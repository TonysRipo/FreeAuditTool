import { AuditUniverseController } from '../src/controllers/auditUniverseController';
import { AuditUniverseService } from '../src/services/auditUniverseService';

describe('AuditUniverseController', () => {
    let auditUniverseController: AuditUniverseController;
    let auditUniverseService: AuditUniverseService;

    beforeEach(() => {
        auditUniverseService = new AuditUniverseService();
        auditUniverseController = new AuditUniverseController(auditUniverseService);
    });

    it('should create a new audit universe entity', async () => {
        const mockEntity = { name: 'New Audit Entity' };
        jest.spyOn(auditUniverseService, 'create').mockResolvedValue(mockEntity);

        const result = await auditUniverseController.create(mockEntity);
        expect(result).toEqual(mockEntity);
        expect(auditUniverseService.create).toHaveBeenCalledWith(mockEntity);
    });

    it('should retrieve an audit universe entity by ID', async () => {
        const mockEntity = { id: 1, name: 'Existing Audit Entity' };
        jest.spyOn(auditUniverseService, 'getById').mockResolvedValue(mockEntity);

        const result = await auditUniverseController.getById(1);
        expect(result).toEqual(mockEntity);
        expect(auditUniverseService.getById).toHaveBeenCalledWith(1);
    });

    it('should retrieve all audit universe entities', async () => {
        const mockEntities = [{ id: 1, name: 'Entity 1' }, { id: 2, name: 'Entity 2' }];
        jest.spyOn(auditUniverseService, 'getAll').mockResolvedValue(mockEntities);

        const result = await auditUniverseController.getAll();
        expect(result).toEqual(mockEntities);
        expect(auditUniverseService.getAll).toHaveBeenCalled();
    });

    it('should delete an audit universe entity by ID', async () => {
        jest.spyOn(auditUniverseService, 'delete').mockResolvedValue(true);

        const result = await auditUniverseController.delete(1);
        expect(result).toBe(true);
        expect(auditUniverseService.delete).toHaveBeenCalledWith(1);
    });
});