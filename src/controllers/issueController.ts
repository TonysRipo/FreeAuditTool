class IssueController {
    constructor(issueService) {
        this.issueService = issueService;
    }

    async createIssue(req, res) {
        try {
            const issueData = req.body;
            const newIssue = await this.issueService.createIssue(issueData);
            res.status(201).json(newIssue);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async getIssues(req, res) {
        try {
            const issues = await this.issueService.getIssues();
            res.status(200).json(issues);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async getIssueById(req, res) {
        try {
            const issueId = req.params.id;
            const issue = await this.issueService.getIssueById(issueId);
            if (!issue) {
                return res.status(404).json({ message: 'Issue not found' });
            }
            res.status(200).json(issue);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async updateIssue(req, res) {
        try {
            const issueId = req.params.id;
            const updatedData = req.body;
            const updatedIssue = await this.issueService.updateIssue(issueId, updatedData);
            if (!updatedIssue) {
                return res.status(404).json({ message: 'Issue not found' });
            }
            res.status(200).json(updatedIssue);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async deleteIssue(req, res) {
        try {
            const issueId = req.params.id;
            const deleted = await this.issueService.deleteIssue(issueId);
            if (!deleted) {
                return res.status(404).json({ message: 'Issue not found' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

export default IssueController;