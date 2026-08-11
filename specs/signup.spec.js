import TabBar from '../pageobjects/components/TabBar.js';
import LoginPage from '../pageobjects/Login.page.js';
import NativeAlert from '../pageobjects/components/NativeAlert.js';

describe('Cadastro WebdriverIO', () => {
    beforeEach(async () => {
        await TabBar.waitForTabBarShown();
        await TabBar.openLogin();
        await LoginPage.waitForIsShown(true);
    });

    it('deve realizar cadastro com email e senha válidos', async () => {
        const dados = await LoginPage.signupComCredenciaisValidas();
        await NativeAlert.validarEFechar(dados.alertaEsperado, dados.botaoAlerta);
    });
});
