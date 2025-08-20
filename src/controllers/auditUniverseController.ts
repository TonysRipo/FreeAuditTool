export class AuditUniverseController {
    private auditUniverseService: any; // Replace 'any' with the actual type of your service

    constructor(auditUniverseService: any) { // Replace 'any' with the actual type of your service
        this.auditUniverseService = auditUniverseService;
    }

    public async addAuditEntity(req: any, res: any): Promise<void> {
        try {
            const newEntity = req.body;
            const result = await this.auditUniverseService.addEntity(newEntity);
            res.status(201).json(result);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    public async getAuditEntities(req: any, res: any): Promise<void> {
        try {
            const entities = await this.auditUniverseService.getEntities();
            res.status(200).json(entities);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    // Additional methods for updating and deleting audit entities can be added here
}