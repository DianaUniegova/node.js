import { sendText, sendMethodNotAllowed } from '../utils/response.js';

export function showNotes(req, res, url) {
    if (req.method !== 'GET') {
        sendMethodNotAllowed(res);
        return;
    }

    const search = url.searchParams.get('search');

    if (search) {
        sendText(res, 200, `Список нотаток. Пошук: ${search}`);
    } else {
        sendText(res, 200, 'Список нотаток');
    }
}