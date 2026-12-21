import fs from 'node:fs/promises';
import path from 'node:path';
import { publicDir } from '../config.js';
import { mimeTypes } from '../utils/mimeTypes.js';
import { sendText } from '../utils/response.js';

export async function serveStatic(req, res, url) {
    const filePath = path.join(publicDir, url.pathname);

    if (!filePath.startsWith(publicDir + path.sep)) {
        sendText(res, 403, 'Доступ заборонено');
        return;
    }

    try {
        const data = await fs.readFile(filePath);
        const type = mimeTypes[path.extname(filePath)] || 'application/octet-stream';
        res.writeHead(200, { 'Content-Type': type });
        res.end(data);
    } catch {
        sendText(res, 404, 'Сторінку не знайдено');
    }
}