class EvidenceController {
    constructor(private evidenceService: EvidenceService) {}

    async storeEvidence(req: Request, res: Response) {
        try {
            const evidenceData = req.body;
            const evidence = await this.evidenceService.storeEvidence(evidenceData);
            res.status(201).json(evidence);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async getEvidence(req: Request, res: Response) {
        try {
            const evidenceId = req.params.id;
            const evidence = await this.evidenceService.getEvidence(evidenceId);
            if (!evidence) {
                return res.status(404).json({ message: 'Evidence not found' });
            }
            res.status(200).json(evidence);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async updateEvidence(req: Request, res: Response) {
        try {
            const evidenceId = req.params.id;
            const updatedData = req.body;
            const updatedEvidence = await this.evidenceService.updateEvidence(evidenceId, updatedData);
            if (!updatedEvidence) {
                return res.status(404).json({ message: 'Evidence not found' });
            }
            res.status(200).json(updatedEvidence);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async deleteEvidence(req: Request, res: Response) {
        try {
            const evidenceId = req.params.id;
            const result = await this.evidenceService.deleteEvidence(evidenceId);
            if (!result) {
                return res.status(404).json({ message: 'Evidence not found' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

export default EvidenceController;