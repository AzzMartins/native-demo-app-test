import TabBar from '../pageobjects/components/TabBar.js';
import FormsPage from '../pageobjects/Forms.page.js';
import NativeAlert from '../pageobjects/components/NativeAlert.js';

describe('Formulários WebdriverIO - Comportamentos inválidos', () => {
    beforeEach(async () => {
        await TabBar.waitForTabBarShown();
        await TabBar.openForms();
        await FormsPage.waitForIsShown(true);
    });

    it('deve manter o switch desligado no estado inicial', async () => {
        const dados = await FormsPage.validarSwitchDesligado();
        await expect(await FormsPage.isSwitchActive()).toEqual(dados.estadoEsperado);
    });

    it('deve não exibir texto digitado quando o input está vazio', async () => {
        const dados = await FormsPage.preencherInputVazio();
        await expect(FormsPage.inputTextResult).not.toHaveText(
            expect.stringContaining(dados.textoReferencia),
        );
    });

    it('deve não abrir alerta ao tocar no botão inativo', async () => {
        await FormsPage.tocarBotaoInativoSemEfeito();
        await NativeAlert.waitForIsShown(false);
    });
});
