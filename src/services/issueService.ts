// src/services/issueService.ts

export class IssueService {
    private issues: any[] = []; // This will hold the issues

    // Method to create a new issue
    createIssue(issue: any): void {
        this.issues.push(issue);
    }

    // Method to get all issues
    getAllIssues(): any[] {
        return this.issues;
    }

    // Method to get an issue by ID
    getIssueById(id: string): any | undefined {
        return this.issues.find(issue => issue.id === id);
    }

    // Method to update an issue
    updateIssue(id: string, updatedIssue: any): boolean {
        const index = this.issues.findIndex(issue => issue.id === id);
        if (index !== -1) {
            this.issues[index] = { ...this.issues[index], ...updatedIssue };
            return true;
        }
        return false;
    }

    // Method to delete an issue
    deleteIssue(id: string): boolean {
        const index = this.issues.findIndex(issue => issue.id === id);
        if (index !== -1) {
            this.issues.splice(index, 1);
            return true;
        }
        return false;
    }
}