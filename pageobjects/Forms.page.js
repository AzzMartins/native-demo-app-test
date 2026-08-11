import BasePage from './BasePage.js';
import { loadCredentials } from '../helpers/dataLoader.js';
import NativeAlert from './components/NativeAlert.js';

const SELECTORS = {
    SCREEN: '~Forms-screen',
};

class FormsPage extends BasePage {
    constructor() {
        super(SELECTORS.SCREEN);
    }

    get input() {
        return $('~text-input');
    }

    get inputTextResult() {
        return $('~input-text-result');
    }

    get switchElement() {
        return $('~switch');
    }

    get dropDown() {
        return $('~Dropdown');
    }

    get dropDownChevron() {
        return $('~dropdown-chevron');
    }

    get activeButton() {
        return $('~button-Active');
    }

    get inActiveButton() {
        return $('~button-Inactive');
    }

    async tapOnInputTextResult() {
        await this.inputTextResult.click();
    }

    async tapOnSwitch() {
        await this.switchElement.click();
    }

    async tapOnDropDown() {
        if (driver.isIOS) {
            await this.dropDownChevron.click();
            return;
        }

        await this.dropDown.click();
    }

    async tapOnActiveButton() {
        await this.activeButton.click();
    }

    async tapOnInActiveButton() {
        await this.inActiveButton.click();
    }

    async isSwitchActive() {
        if (driver.isAndroid) {
            return (await this.switchElement.getAttribute('checked')) === 'true';
        }

        return (await this.switchElement.getText()) === '1';
    }

    async getDropDownText() {
        const selector = driver.isAndroid
            ? '//*[@content-desc="Dropdown"]//android.widget.EditText'
            : '-ios class chain:**/*[`name == "Dropdown"`]/**/*[`name == "text_input"`]';

        return $(selector).getText();
    }

    async validarSwitchDesligado(arquivo = 'forms_invalido.json') {
        const dados = loadCredentials(arquivo).switchDesligado;
        return { estadoEsperado: dados.estadoEsperado };
    }

    async preencherInputVazio(arquivo = 'forms_invalido.json') {
        const dados = loadCredentials(arquivo).inputVazio;
        await this.input.setValue(dados.texto);
        if (await driver.isKeyboardShown()) {
            await this.tapOnInputTextResult();
        }
        return dados;
    }

    async tocarBotaoInativoSemEfeito(arquivo = 'forms_invalido.json') {
        const dados = loadCredentials(arquivo).botaoInativo;
        await this.inActiveButton.scrollIntoView({
            maxScrolls: 2,
            scrollableElement: await this.screen,
        });
        await NativeAlert.waitForIsShown(false);
        await this.tapOnInActiveButton();
        await driver.pause(1000);
        return dados;
    }
}

export default new FormsPage();
