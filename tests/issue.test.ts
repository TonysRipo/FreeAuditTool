import { IssueService } from '../src/services/issueService';
import { Issue } from '../src/models/Issue';

describe('IssueService', () => {
    let issueService: IssueService;

    beforeEach(() => {
        issueService = new IssueService();
    });

    it('should create a new issue', async () => {
        const newIssue = { title: 'Test Issue', description: 'This is a test issue.' };
        const createdIssue = await issueService.createIssue(newIssue);
        expect(createdIssue).toHaveProperty('id');
        expect(createdIssue.title).toBe(newIssue.title);
    });

    it('should retrieve an issue by ID', async () => {
        const issueId = 1; // Assuming an issue with ID 1 exists
        const issue = await issueService.getIssueById(issueId);
        expect(issue).toHaveProperty('id', issueId);
    });

    it('should update an existing issue', async () => {
        const issueId = 1; // Assuming an issue with ID 1 exists
        const updatedData = { title: 'Updated Issue Title' };
        const updatedIssue = await issueService.updateIssue(issueId, updatedData);
        expect(updatedIssue.title).toBe(updatedData.title);
    });

    it('should delete an issue', async () => {
        const issueId = 1; // Assuming an issue with ID 1 exists
        const result = await issueService.deleteIssue(issueId);
        expect(result).toBe(true);
    });
});