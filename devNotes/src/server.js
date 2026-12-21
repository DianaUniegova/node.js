//server.js - точка входу: створює сервер і слухає порт
import http from 'node:http';

console.log('Starting server...');

function sendMethodNotAllowed(res, method) {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Метод ${method} не дозволено`);
}

function sendTextOnPage(res, status, text) {
    res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(text);
}

http.createServer((req, res) => {
    console.log(req.method, req.url);
    const url = new URL(req.url, `http://${req.headers.host}`);
    const search = url.searchParams.get('search');
    if (url.pathname === "/") {
        if (req.method !== 'GET') {
            sendMethodNotAllowed(res, req.method);
        } else {
            sendTextOnPage(res, 200, 'Головна сторінка');
        }
    } else if (url.pathname === "/notes") {
        if (req.method !== 'GET') {
            sendMethodNotAllowed(res, req.method);
        } else if (search) {
            sendTextOnPage(res, 200, `Список нотаток. Пошук: ${search}`);
        } else {
            sendTextOnPage(res, 200, 'Список нотаток');
        }
    } else {
        sendTextOnPage(res, 404, 'Сторінку не знайдено');
    }
}).listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});