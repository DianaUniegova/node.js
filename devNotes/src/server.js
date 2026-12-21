//server.js - точка входу: створює сервер і слухає порт
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';

const viewsDir = path.join(import.meta.dirname, 'views');
const homePath = path.join(viewsDir, 'home.html');

console.log('Starting server...');

function sendMethodNotAllowed(res) {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Метод не дозволено`);
}

function sendTextOnPage(res, status, text) {
    res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(text);
}

async function sendHTML(res, status, filePath) {
    const text = await fs.readFile(filePath, 'utf-8');
    res.writeHead(status, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(text);
}

http.createServer(async (req, res) => {
    console.log(req.method, req.url);
    const url = new URL(req.url, `http://${req.headers.host}`);
    const search = url.searchParams.get('search');
    if (url.pathname === "/") {
        if (req.method !== 'GET') {
            sendMethodNotAllowed(res);
        } else {
            try {
                await sendHTML(res, 200, homePath);
            } catch (error) {
                console.error('Error occurred while sending HTML:', error);
                sendTextOnPage(res, 500, 'Internal Server Error');
            }
        }
    } else if (url.pathname === "/notes") {
        if (req.method !== 'GET') {
            sendMethodNotAllowed(res);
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