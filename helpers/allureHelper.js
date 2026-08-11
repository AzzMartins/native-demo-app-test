import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import allureReporter from '@wdio/allure-reporter';

const APP_VERSION = '2.2.0';

export function ensureDirectory(path) {
    if (!existsSync(path)) {
        mkdirSync(path, { recursive: true });
    }
}

export function writeAllureEnvironment(capabilities) {
    const outputDir = join(process.cwd(), 'allure-results');
    ensureDirectory(outputDir);

    const capability = capabilities?.[0] || {};
    const bstackOptions = capability['bstack:options'] || {};
    const environment = {
        Platform: capability.platformName || 'unknown',
        Device:
            capability['appium:deviceName'] ||
            bstackOptions.deviceName ||
            bstackOptions.device ||
            'unknown',
        'Platform Version':
            capability['appium:platformVersion'] ||
            bstackOptions.osVersion ||
            bstackOptions.os_version ||
            'unknown',
        'App Version': APP_VERSION,
        'CI Pipeline': process.env.CI_PIPELINE_ID || process.env.CI_PIPELINE_IID || 'local',
        'CI Job': process.env.CI_JOB_NAME || 'local',
        Runner: process.env.CI ? 'GitLab CI' : 'local',
    };

    const content = Object.entries(environment)
        .map(([key, value]) => `${key}=${value}`)
        .join('\n');

    writeFileSync(join(outputDir, 'environment.properties'), content);
}

export async function attachFailureEvidence(error) {
    if (!error) {
        return;
    }

    try {
        const screenshot = await browser.takeScreenshot();
        allureReporter.addAttachment(
            'Screenshot',
            Buffer.from(screenshot, 'base64'),
            'image/png',
        );
    } catch (screenshotError) {
        allureReporter.addAttachment(
            'Screenshot Error',
            screenshotError.message,
            'text/plain',
        );
    }

    allureReporter.addAttachment(
        'Error Log',
        error.stack || String(error),
        'text/plain',
    );
}
