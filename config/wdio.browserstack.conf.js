import { config as sharedConfig } from './wdio.shared.conf.js';

const platform = (process.env.PLATFORM || 'android').toLowerCase();
const buildName = process.env.CI_PIPELINE_ID || `local-${Date.now()}`;

const androidCapabilities = {
    platformName: 'Android',
    'wdio:maxInstances': 1,
    'appium:app':
        process.env.BROWSERSTACK_APP_ID_ANDROID ||
        process.env.BROWSERSTACK_APP_ID ||
        'bs://BROWSERSTACK_APP_ID_ANDROID',
    'bstack:options': {
        deviceName: process.env.BS_ANDROID_DEVICE || 'Google Pixel 8',
        osVersion: process.env.BS_ANDROID_OS || '14.0',
        projectName: 'native-demo-app-mobile-tests',
        buildName: `android-${buildName}`,
        sessionName: 'Android BrowserStack Tests',
        debug: true,
        networkLogs: true,
    },
};

const iosCapabilities = {
    platformName: 'iOS',
    'wdio:maxInstances': 1,
    'appium:app':
        process.env.BROWSERSTACK_APP_ID_IOS ||
        process.env.BROWSERSTACK_APP_ID ||
        'bs://BROWSERSTACK_APP_ID_IOS',
    'bstack:options': {
        deviceName: process.env.BS_IOS_DEVICE || 'iPhone 15',
        osVersion: process.env.BS_IOS_OS || '17',
        projectName: 'native-demo-app-mobile-tests',
        buildName: `ios-${buildName}`,
        sessionName: 'iOS BrowserStack Tests',
        debug: true,
        networkLogs: true,
    },
};

export const config = {
    ...sharedConfig,
    user: process.env.BROWSERSTACK_USERNAME,
    key: process.env.BROWSERSTACK_ACCESS_KEY,
    specs: ['../specs/**/*.spec.js'],
    capabilities: [platform === 'ios' ? iosCapabilities : androidCapabilities],
    services: ['browserstack'],
    reporters: [
        'spec',
        [
            'allure',
            {
                outputDir: `allure-results-${platform}`,
                disableWebdriverStepsReporting: true,
                disableWebdriverScreenshotsReporting: false,
            },
        ],
    ],
    onPrepare(_config, capabilities) {
        sharedConfig.onPrepare(_config, capabilities);
    },
};
