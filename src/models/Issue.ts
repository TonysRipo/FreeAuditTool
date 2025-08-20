class Issue {
    constructor(
        public id: string,
        public title: string,
        public description: string,
        public status: 'open' | 'in-progress' | 'resolved',
        public createdAt: Date,
        public updatedAt: Date
    ) {}

    // Method to update the status of the issue
    public updateStatus(newStatus: 'open' | 'in-progress' | 'resolved'): void {
        this.status = newStatus;
        this.updatedAt = new Date();
    }

    // Method to get a summary of the issue
    public getSummary(): string {
        return `${this.title} - ${this.status}`;
    }
}

export default Issue;