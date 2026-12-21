import fs from 'node:fs/promises';
import path from 'node:path';
import { viewsDir } from '../config.js';
import { sendHtml } from '../utils/response.js';
import { sendText, sendMethodNotAllowed } from '../utils/response.js';
import { getAllNotes } from '../models/notesModel.js';

export async function showNotes(req, res, url) {
    if (req.method !== 'GET') {
        sendMethodNotAllowed(res);
        return;
    }

    try {
        const search = url.searchParams.get('search') || '';
        let notes = await getAllNotes();

        if (search) {
            const query = search.toLowerCase();
            notes = notes.filter(note =>
                note.title.toLowerCase().includes(query) ||
                note.content.toLowerCase().includes(query)
            );
        }

        const items = notes.map(note => `
        <li>
            <h2>${note.title}</h2>
            <p>${note.content}</p>
        </li>`).join('');

        const template = await fs.readFile(path.join(viewsDir, 'notes.html'), 'utf-8');
        const html = template
            .replace('{{notes}}', items || '<li>Нічого не знайдено</li>')
            .replace('{{search}}', search);

        sendHtml(res, 200, html);
    } catch (error) {
        console.error('Помилка на сторінці нотаток:', error);
        sendText(res, 500, 'Помилка сервера');
    }
}