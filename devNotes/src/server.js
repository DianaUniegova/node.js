import http from 'node:http';
import { PORT } from './config.js';
import { handleRequest } from './router.js';

http.createServer(handleRequest).listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

