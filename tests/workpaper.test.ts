import { WorkpaperService } from '../src/services/workpaperService';
import { WorkpaperController } from '../src/controllers/workpaperController';

describe('WorkpaperController', () => {
    let workpaperController: WorkpaperController;
    let workpaperService: WorkpaperService;

    beforeEach(() => {
        workpaperService = new WorkpaperService();
        workpaperController = new WorkpaperController(workpaperService);
    });

    it('should create a workpaper', async () => {
        const workpaperData = { title: 'Test Workpaper', description: 'Description of test workpaper' };
        const createSpy = jest.spyOn(workpaperService, 'createWorkpaper').mockResolvedValue(workpaperData);

        const result = await workpaperController.createWorkpaper(workpaperData);

        expect(createSpy).toHaveBeenCalledWith(workpaperData);
        expect(result).toEqual(workpaperData);
    });

    it('should retrieve a workpaper by ID', async () => {
        const workpaperId = '1';
        const workpaperData = { id: workpaperId, title: 'Test Workpaper', description: 'Description of test workpaper' };
        const findSpy = jest.spyOn(workpaperService, 'getWorkpaperById').mockResolvedValue(workpaperData);

        const result = await workpaperController.getWorkpaperById(workpaperId);

        expect(findSpy).toHaveBeenCalledWith(workpaperId);
        expect(result).toEqual(workpaperData);
    });

    it('should update a workpaper', async () => {
        const workpaperId = '1';
        const updatedData = { title: 'Updated Workpaper', description: 'Updated description' };
        const updateSpy = jest.spyOn(workpaperService, 'updateWorkpaper').mockResolvedValue(updatedData);

        const result = await workpaperController.updateWorkpaper(workpaperId, updatedData);

        expect(updateSpy).toHaveBeenCalledWith(workpaperId, updatedData);
        expect(result).toEqual(updatedData);
    });

    it('should delete a workpaper', async () => {
        const workpaperId = '1';
        const deleteSpy = jest.spyOn(workpaperService, 'deleteWorkpaper').mockResolvedValue(true);

        const result = await workpaperController.deleteWorkpaper(workpaperId);

        expect(deleteSpy).toHaveBeenCalledWith(workpaperId);
        expect(result).toBe(true);
    });
});