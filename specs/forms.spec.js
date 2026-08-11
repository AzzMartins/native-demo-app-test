import TabBar from '../pageobjects/components/TabBar.js';
import FormsPage from '../pageobjects/Forms.page.js';
import Picker from '../pageobjects/components/Picker.js';
import NativeAlert from '../pageobjects/components/NativeAlert.js';

describe('Formulários WebdriverIO', () => {
    beforeEach(async () => {
        await TabBar.waitForTabBarShown();
        await TabBar.openForms();
        await FormsPage.waitForIsShown(true);
    });

    it('deve preencher o input e validar o texto exibido', async () => {
        const text = 'Hello, this is a demo app';

        await FormsPage.input.setValue(text);
        await expect(FormsPage.inputTextResult).toHaveText(
            expect.stringContaining(text),
        );

        if (await driver.isKeyboardShown()) {
            await FormsPage.tapOnInputTextResult();
        }
    });

    it('deve alternar o switch e selecionar um valor no dropdown', async () => {
        await expect(await FormsPage.isSwitchActive()).toEqual(false);

        await FormsPage.tapOnSwitch();
        await expect(await FormsPage.isSwitchActive()).toEqual(true);

        await FormsPage.tapOnDropDown();
        await Picker.selectValue('This app is awesome');
        await expect(await FormsPage.getDropDownText()).toContain('This app is awesome');
    });

    it('deve abrir alerta ao tocar no botão ativo', async () => {
        await FormsPage.activeButton.scrollIntoView({
            maxScrolls: 2,
            scrollableElement: await FormsPage.screen,
        });
        await FormsPage.tapOnActiveButton();
        await NativeAlert.waitForIsShown(true);
        await expect(await NativeAlert.text()).toContain('This button is');
        await NativeAlert.tapOnButtonWithText('OK');
        await NativeAlert.waitForIsShown(false);
    });
});
