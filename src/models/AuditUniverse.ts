export interface AuditEntity {
    id: string;
    name: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
}

export class AuditUniverse {
    private auditEntities: AuditEntity[];

    constructor() {
        this.auditEntities = [];
    }

    public addEntity(entity: AuditEntity): void {
        this.auditEntities.push(entity);
    }

    public getEntities(): AuditEntity[] {
        return this.auditEntities;
    }

    public findEntityById(id: string): AuditEntity | undefined {
        return this.auditEntities.find(entity => entity.id === id);
    }

    public updateEntity(id: string, updatedEntity: Partial<AuditEntity>): void {
        const entityIndex = this.auditEntities.findIndex(entity => entity.id === id);
        if (entityIndex !== -1) {
            this.auditEntities[entityIndex] = { ...this.auditEntities[entityIndex], ...updatedEntity };
        }
    }

    public removeEntity(id: string): void {
        this.auditEntities = this.auditEntities.filter(entity => entity.id !== id);
    }
}