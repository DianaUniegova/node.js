import { showHome } from './controllers/pagesController.js';
import { showNotes } from './controllers/notesController.js';
import { serveStatic } from './controllers/staticController.js';
import { sendText } from './utils/response.js';

const routes = {
    '/': showHome,
    '/notes': showNotes
};

const staticPrefixes = ['/css/', '/js/', '/images/'];

export async function handleRequest(req, res) {
    const url = new URL(req.url, `http://${req.headers.host}`);
    console.log(req.method, url.pathname);

    const handler = routes[url.pathname];
    if (handler) {
        await handler(req, res, url);
        return;
    }

    const isStatic = staticPrefixes.some(prefix => url.pathname.startsWith(prefix));
    if (isStatic && req.method === 'GET') {
        await serveStatic(req, res, url);
        return;
    }

    sendText(res, 404, 'Сторінку не знайдено');
}