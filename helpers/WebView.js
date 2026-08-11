export const CONTEXT_REF = {
    NATIVE_APP: 'NATIVE_APP',
    WEBVIEW: 'WEBVIEW',
};

const DOCUMENT_READY_STATE = {
    COMPLETE: 'complete',
};

export default class WebViewHelper {
    async waitForWebViewContextAdded() {
        let webviewName = '';

        await driver.waitUntil(
            async () => {
                const currentContexts = await driver.getContexts({
                    returnAndroidDescriptionData: true,
                    returnDetailedContexts: true,
                });

                const appIdentifier = driver.isIOS
                    ? 'process-wdiodemoapp'
                    : await driver.getCurrentPackage();

                return (
                    currentContexts.length > 1 &&
                    currentContexts.find((context) => {
                        if (driver.isIOS) {
                            const foundContext =
                                context.bundleId === appIdentifier &&
                                context.url !== 'about:blank';

                            if (foundContext) {
                                webviewName = context.id;
                            }

                            return foundContext;
                        }

                        return (
                            context.packageName === appIdentifier &&
                            context.androidWebviewData?.empty === false
                        );
                    })
                );
            },
            {
                timeout: 45000,
                timeoutMsg: 'Webview context not loaded',
                interval: 100,
            },
        );

        return webviewName;
    }

    async waitForDocumentFullyLoaded() {
        await driver.waitUntil(
            async () =>
                (await driver.execute(() => document.readyState)) ===
                DOCUMENT_READY_STATE.COMPLETE,
            {
                timeout: 15000,
                timeoutMsg: 'Website not loaded',
                interval: 100,
            },
        );
    }

    async waitForWebsiteLoaded() {
        const webviewName = await this.waitForWebViewContextAdded();

        if (driver.isIOS) {
            await driver.switchAppiumContext(webviewName);
        } else {
            await driver.switchContext({
                title: /WebdriverIO.*/,
                url: 'https://webdriver.io/',
            });
        }

        await this.waitForDocumentFullyLoaded();
        await driver.switchContext(CONTEXT_REF.NATIVE_APP);
    }

    async waitForWebViewIsDisplayedByXpath(isShown = true) {
        const selector = driver.isAndroid
            ? '*//android.webkit.WebView'
            : '*//XCUIElementTypeWebView';

        return $(selector).waitForDisplayed({
            timeout: 45000,
            reverse: !isShown,
        });
    }
}
