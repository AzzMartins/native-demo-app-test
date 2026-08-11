import TabBar from '../pageobjects/components/TabBar.js';
import LoginPage from '../pageobjects/Login.page.js';

describe('Cadastro WebdriverIO - Erros de validação', () => {
    beforeEach(async () => {
        await TabBar.waitForTabBarShown();
        await TabBar.openLogin();
        await LoginPage.waitForIsShown(true);
    });

    it('deve exibir erro quando o email é inválido', async () => {
        const dados = await LoginPage.signupComEmailInvalido();
        const errorElement = await LoginPage.waitForErrorMessage(dados.erroEsperado);
        await expect(errorElement).toBeDisplayed();
    });

    it('deve exibir erro quando a senha tem menos de 8 caracteres', async () => {
        const dados = await LoginPage.signupComSenhaCurta();
        const errorElement = await LoginPage.waitForErrorMessage(dados.erroEsperado);
        await expect(errorElement).toBeDisplayed();
    });

    it('deve exibir erro quando as senhas do cadastro não coincidem', async () => {
        const dados = await LoginPage.signupComSenhasDiferentes();
        const errorElement = await LoginPage.waitForErrorMessage(dados.erroEsperado);
        await expect(errorElement).toBeDisplayed();
    });
});
