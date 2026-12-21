import path from 'node:path';       

export const PORT = 3000;
export const viewsDir = path.join(import.meta.dirname, 'views');
export const publicDir = path.join(import.meta.dirname, '..', 'public');