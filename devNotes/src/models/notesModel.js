import fs from 'node:fs/promises';
import { notesFile } from '../config.js';

export async function getAllNotes() {
    const raw = await fs.readFile(notesFile, 'utf-8');
    return JSON.parse(raw);
}