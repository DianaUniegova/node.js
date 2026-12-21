import fs from 'node:fs/promises';
import path from 'node:path';
import { viewsDir } from '../config.js';
import { sendHtml, sendText, sendMethodNotAllowed } from '../utils/response.js';

export async function showHome(req, res) {
    if (req.method !== 'GET') {
        sendMethodNotAllowed(res);
        return;
    }

    try {
        const html = await fs.readFile(path.join(viewsDir, 'home.html'), 'utf-8');
        sendHtml(res, 200, html);
    } catch (error) {
        console.error('Помилка читання home.html:', error);
        sendText(res, 500, 'Помилка сервера');
    }
}