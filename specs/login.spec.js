import TabBar from '../pageobjects/components/TabBar.js';
import LoginPage from '../pageobjects/Login.page.js';
import NativeAlert from '../pageobjects/components/NativeAlert.js';

describe('Login WebdriverIO', () => {
    beforeEach(async () => {
        await TabBar.waitForTabBarShown();
        await TabBar.openLogin();
        await LoginPage.waitForIsShown(true);
    });

    it('deve realizar login com email e senha válidas', async () => {
        const dados = await LoginPage.loginComCredenciaisValidas();
        await NativeAlert.validarEFechar(dados.alertaEsperado, dados.botaoAlerta);
    });
});
