export class WorkpaperService {
    private workpapers: any[] = [];

    public createWorkpaper(workpaper: any): void {
        // Validate and process the workpaper data
        this.workpapers.push(workpaper);
    }

    public getWorkpapers(): any[] {
        return this.workpapers;
    }

    public updateWorkpaper(id: string, updatedData: any): void {
        const index = this.workpapers.findIndex(wp => wp.id === id);
        if (index !== -1) {
            this.workpapers[index] = { ...this.workpapers[index], ...updatedData };
        }
    }

    public deleteWorkpaper(id: string): void {
        this.workpapers = this.workpapers.filter(wp => wp.id !== id);
    }
}