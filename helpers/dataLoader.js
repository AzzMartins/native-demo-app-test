import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

export function loadCredentials(filename = 'login.json') {
    const filePath = join(__dirname, '..', 'data', filename);
    const content = readFileSync(filePath, 'utf-8');
    return JSON.parse(content);
}
