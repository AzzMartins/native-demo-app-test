import { join } from 'node:path';
import { configureAndroidEnv } from '../scripts/env-android.js';
import { config as sharedConfig } from './wdio.shared.conf.js';

configureAndroidEnv();

export const config = {
    ...sharedConfig,
    specs: ['../specs/**/*.spec.js'],
    capabilities: [
        {
            platformName: 'Android',
            'wdio:maxInstances': 1,
            'appium:deviceName': process.env.ANDROID_DEVICE_NAME || 'emulator-5554',
            'appium:platformVersion': process.env.ANDROID_PLATFORM_VERSION || '15.0',
            'appium:orientation': 'PORTRAIT',
            'appium:automationName': 'UiAutomator2',
            'appium:app': join(
                process.cwd(),
                'apps',
                'android.wdio.native.app.v2.2.0.apk',
            ),
            'appium:appWaitActivity': 'com.wdiodemoapp.MainActivity',
            'appium:newCommandTimeout': 240,
        },
    ],
    services: [
        [
            'appium',
            {
                args: {
                    relaxedSecurity: true,
                    log: './logs/appium.log',
                    useDrivers: 'uiautomator2',
                },
                appiumStartTimeout: 120000,
            },
        ],
    ],
};
