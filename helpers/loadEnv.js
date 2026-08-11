import { existsSync } from 'node:fs';
import { join } from 'node:path';
import dotenv from 'dotenv';

const envPath = join(process.cwd(), '.env');

if (existsSync(envPath)) {
    dotenv.config({ path: envPath, override: false });
}
