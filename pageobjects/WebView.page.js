import WebViewHelper from '../helpers/WebView.js';

class WebViewPage extends WebViewHelper {
    async openAndValidateWebView() {
        await this.waitForWebViewContextAdded();
        await this.waitForWebViewIsDisplayedByXpath();
    }
}

export default new WebViewPage();
