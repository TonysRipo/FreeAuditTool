import { EvidenceService } from '../src/services/evidenceService';
import { EvidenceController } from '../src/controllers/evidenceController';

describe('EvidenceController', () => {
    let evidenceService: EvidenceService;
    let evidenceController: EvidenceController;

    beforeEach(() => {
        evidenceService = new EvidenceService();
        evidenceController = new EvidenceController(evidenceService);
    });

    it('should store evidence', async () => {
        const mockEvidence = { id: 1, description: 'Test Evidence' };
        jest.spyOn(evidenceService, 'storeEvidence').mockResolvedValue(mockEvidence);

        const result = await evidenceController.storeEvidence(mockEvidence);
        expect(result).toEqual(mockEvidence);
        expect(evidenceService.storeEvidence).toHaveBeenCalledWith(mockEvidence);
    });

    it('should retrieve evidence by id', async () => {
        const mockEvidence = { id: 1, description: 'Test Evidence' };
        jest.spyOn(evidenceService, 'getEvidenceById').mockResolvedValue(mockEvidence);

        const result = await evidenceController.getEvidenceById(1);
        expect(result).toEqual(mockEvidence);
        expect(evidenceService.getEvidenceById).toHaveBeenCalledWith(1);
    });

    it('should handle errors when storing evidence', async () => {
        const mockError = new Error('Error storing evidence');
        jest.spyOn(evidenceService, 'storeEvidence').mockRejectedValue(mockError);

        await expect(evidenceController.storeEvidence({})).rejects.toThrow('Error storing evidence');
    });
});