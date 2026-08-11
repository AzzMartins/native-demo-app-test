import { createWriteStream, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, '..');
const appsDir = join(rootDir, 'apps');

const RELEASE_BASE = 'https://github.com/webdriverio/native-demo-app/releases/download/v2.2.0';
const FILES = [
    {
        name: 'android.wdio.native.app.v2.2.0.apk',
        url: `${RELEASE_BASE}/android.wdio.native.app.v2.2.0.apk`,
    },
    {
        name: 'ios.simulator.wdio.native.app.v2.2.0.zip',
        url: `${RELEASE_BASE}/ios.simulator.wdio.native.app.v2.2.0.zip`,
    },
];

async function downloadFile(url, destination) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Failed to download ${url}: ${response.status} ${response.statusText}`);
    }

    if (!response.body) {
        throw new Error(`No response body for ${url}`);
    }

    await pipeline(Readable.fromWeb(response.body), createWriteStream(destination));
}

async function main() {
    if (!existsSync(appsDir)) {
        mkdirSync(appsDir, { recursive: true });
    }

    for (const file of FILES) {
        const destination = join(appsDir, file.name);

        if (existsSync(destination)) {
            console.log(`Skipping ${file.name} (already exists)`);
            continue;
        }

        console.log(`Downloading ${file.name}...`);
        await downloadFile(file.url, destination);
        console.log(`Saved ${destination}`);
    }

    console.log('All app files are ready in ./apps');
}

main().catch((error) => {
    console.error(error.message);
    process.exit(1);
});
