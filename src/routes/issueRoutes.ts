import { Router } from 'express';
import IssueController from '../controllers/issueController';

const router = Router();
const issueController = new IssueController();

// Define routes for managing issues
router.post('/', issueController.createIssue.bind(issueController));
router.get('/', issueController.getAllIssues.bind(issueController));
router.get('/:id', issueController.getIssueById.bind(issueController));
router.put('/:id', issueController.updateIssue.bind(issueController));
router.delete('/:id', issueController.deleteIssue.bind(issueController));

export default router;