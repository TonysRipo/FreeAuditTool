export type Workpaper = {
    id: string;
    title: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
    status: 'draft' | 'review' | 'final';
};

export type Evidence = {
    id: string;
    workpaperId: string;
    filePath: string;
    description: string;
    createdAt: Date;
};

export type Issue = {
    id: string;
    workpaperId: string;
    description: string;
    status: 'open' | 'in-progress' | 'resolved';
    createdAt: Date;
    updatedAt: Date;
};

export type AuditUniverse = {
    id: string;
    name: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
};

export type User = {
    id: string;
    username: string;
    password: string;
    role: 'admin' | 'auditor';
    createdAt: Date;
};