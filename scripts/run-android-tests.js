import { spawnSync } from 'node:child_process';
import '../helpers/loadEnv.js';
import { configureAndroidEnv } from './env-android.js';

configureAndroidEnv({ strict: true });

const wdioArgs = ['run', 'config/wdio.android.conf.js', ...process.argv.slice(2)];
const result = spawnSync('npx', ['wdio', ...wdioArgs], {
    stdio: 'inherit',
    shell: true,
    env: process.env,
});

process.exit(result.status ?? 1);
