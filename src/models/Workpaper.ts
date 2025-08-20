// src/models/Workpaper.ts

import { Schema, model } from 'mongoose';

interface IWorkpaper {
    title: string;
    description: string;
    createdDate: Date;
    updatedDate: Date;
    status: string;
    evidenceIds: string[];
}

const workpaperSchema = new Schema<IWorkpaper>({
    title: { type: String, required: true },
    description: { type: String, required: true },
    createdDate: { type: Date, default: Date.now },
    updatedDate: { type: Date, default: Date.now },
    status: { type: String, enum: ['Draft', 'In Review', 'Final'], default: 'Draft' },
    evidenceIds: [{ type: String }]
});

const Workpaper = model<IWorkpaper>('Workpaper', workpaperSchema);

export default Workpaper;