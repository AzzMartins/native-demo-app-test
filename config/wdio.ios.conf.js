import { join } from 'node:path';
import { config as sharedConfig } from './wdio.shared.conf.js';

export const config = {
    ...sharedConfig,
    specs: ['../specs/**/*.spec.js'],
    capabilities: [
        {
            platformName: 'iOS',
            'wdio:maxInstances': 1,
            'appium:deviceName': process.env.IOS_DEVICE_NAME || 'iPhone 16 Pro',
            'appium:platformVersion': process.env.IOS_PLATFORM_VERSION || '18.5',
            'appium:orientation': 'PORTRAIT',
            'appium:automationName': 'XCUITest',
            'appium:app': join(
                process.cwd(),
                'apps',
                'ios.simulator.wdio.native.app.v2.2.0.zip',
            ),
            'appium:newCommandTimeout': 240,
            'appium:webviewConnectTimeout': 20000,
            'appium:additionalWebviewBundleIds': ['*'],
            'appium:maxTypingFrequency': 30,
        },
    ],
    services: [
        [
            'appium',
            {
                args: {
                    relaxedSecurity: true,
                    log: './logs/appium.log',
                },
            },
        ],
    ],
};
