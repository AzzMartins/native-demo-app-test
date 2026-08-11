import TabBar from '../pageobjects/components/TabBar.js';
import LoginPage from '../pageobjects/Login.page.js';

describe('Login WebdriverIO - Erros de validação', () => {
    beforeEach(async () => {
        await TabBar.waitForTabBarShown();
        await TabBar.openLogin();
        await LoginPage.waitForIsShown(true);
    });

    it('deve exibir erro quando os campos de login estão vazios', async () => {
        const dados = await LoginPage.loginComCamposVazios();
        const errorElement = await LoginPage.waitForErrorMessage(dados.erroEsperado);
        await expect(errorElement).toBeDisplayed();
    });

    it('deve exibir erro quando o email é inválido', async () => {
        const dados = await LoginPage.loginComEmailInvalido();
        const errorElement = await LoginPage.waitForErrorMessage(dados.erroEsperado);
        await expect(errorElement).toBeDisplayed();
    });

    it('deve exibir erro quando a senha tem menos de 8 caracteres', async () => {
        const dados = await LoginPage.loginComSenhaCurta();
        const errorElement = await LoginPage.waitForErrorMessage(dados.erroEsperado);
        await expect(errorElement).toBeDisplayed();
    });
});
