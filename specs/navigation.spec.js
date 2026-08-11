import TabBar from '../pageobjects/components/TabBar.js';
import WebViewPage from '../pageobjects/WebView.page.js';
import FormsPage from '../pageobjects/Forms.page.js';
import SwipePage from '../pageobjects/Swipe.page.js';

describe('Navegação WebdriverIO', () => {
    beforeEach(async () => {
        await TabBar.waitForTabBarShown();
    });

    it('deve navegar para WebView e validar o carregamento', async () => {
        await TabBar.openWebView();
        await WebViewPage.openAndValidateWebView();
    });

    it('deve navegar para a tela Forms', async () => {
        await TabBar.openForms();
        await FormsPage.waitForIsShown(true);
    });

    it('deve navegar para a tela Swipe', async () => {
        await TabBar.openSwipe();
        await SwipePage.waitForIsShown(true);
    });
});
