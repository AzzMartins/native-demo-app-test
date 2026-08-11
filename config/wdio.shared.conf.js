import '../helpers/loadEnv.js';
import { attachFailureEvidence, ensureDirectory, writeAllureEnvironment } from '../helpers/allureHelper.js';

export const config = {
    runner: 'local',
    specs: [],
    exclude: [],
    maxInstances: 1,
    logLevel: 'info',
    bail: 0,
    waitforTimeout: 45000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    framework: 'mocha',
    reporters: [
        'spec',
        [
            'allure',
            {
                outputDir: 'allure-results',
                disableWebdriverStepsReporting: true,
                disableWebdriverScreenshotsReporting: false,
            },
        ],
    ],
    mochaOpts: {
        ui: 'bdd',
        timeout: 180000,
    },
    services: [],

    onPrepare(_config, capabilities) {
        ensureDirectory('allure-results');
        ensureDirectory('logs');
        ensureDirectory('screenshots');
        writeAllureEnvironment(capabilities);
    },

    before: async () => {
        if (driver.isAndroid) {
            await driver.updateSettings({
                waitForSelectorTimeout: 3000,
            });
        }
    },

    afterTest: async (_test, _context, { error }) => {
        await attachFailureEvidence(error);
    },
};
