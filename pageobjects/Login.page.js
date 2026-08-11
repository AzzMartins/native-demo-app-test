import BasePage from './BasePage.js';
import { loadCredentials } from '../helpers/dataLoader.js';

const SELECTORS = {
    SCREEN: '~Login-screen',
};

class LoginPage extends BasePage {
    constructor() {
        super(SELECTORS.SCREEN);
    }

    get loginContainerButton() {
        return $('~button-login-container');
    }

    get signUpContainerButton() {
        return $('~button-sign-up-container');
    }

    get loginButton() {
        return $('~button-LOGIN');
    }

    get signUpButton() {
        return $('~button-SIGN UP');
    }

    get email() {
        return $('~input-email');
    }

    get password() {
        return $('~input-password');
    }

    get repeatPassword() {
        return $('~input-repeat-password');
    }

    async tapOnLoginContainerButton() {
        await this.loginContainerButton.click();
    }

    async tapOnSignUpContainerButton() {
        await this.signUpContainerButton.click();
    }

    async dismissKeyboardIfShown() {
        if (await driver.isKeyboardShown()) {
            await this.screen.click();
        }
    }

    async scrollToButton(button) {
        await button.scrollIntoView({
            scrollableElement: await this.screen,
        });
    }

    async submitLoginForm({ email, password }) {
        await this.email.setValue(email);
        await this.password.setValue(password);
        await this.dismissKeyboardIfShown();
        await this.scrollToButton(this.loginButton);
        await this.loginButton.click();
    }

    async submitSignUpForm({ email, password, repeatPassword }) {
        await this.email.setValue(email);
        await this.password.setValue(password);
        await this.repeatPassword.setValue(repeatPassword);
        await this.dismissKeyboardIfShown();
        await this.scrollToButton(this.signUpButton);
        await this.signUpButton.click();
    }

    async getVisibleErrorMessage(text) {
        const selector = driver.isAndroid
            ? `//*[contains(@text, "${text}")]`
            : `-ios predicate string:label CONTAINS "${text}" OR name CONTAINS "${text}"`;

        return $(selector);
    }

    async waitForErrorMessage(text) {
        const errorElement = await this.getVisibleErrorMessage(text);
        await errorElement.waitForDisplayed({ timeout: 5000 });
        return errorElement;
    }

    async loginComCredenciaisValidas(arquivo = 'login.json') {
        const dados = loadCredentials(arquivo);
        await this.tapOnLoginContainerButton();
        await this.submitLoginForm({
            email: dados.email,
            password: dados.senha,
        });
        return dados;
    }

    async signupComCredenciaisValidas(arquivo = 'signup.json') {
        const dados = loadCredentials(arquivo);
        await this.tapOnSignUpContainerButton();
        await this.submitSignUpForm({
            email: dados.email,
            password: dados.senha,
            repeatPassword: dados.confirmarSenha,
        });
        return dados;
    }

    async loginComCamposVazios(arquivo = 'login_invalido.json') {
        const dados = loadCredentials(arquivo).camposVazios;
        await this.tapOnLoginContainerButton();
        await this.submitLoginForm({
            email: dados.email,
            password: dados.senha,
        });
        return dados;
    }

    async signupComSenhasDiferentes(arquivo = 'signup_invalido.json') {
        const dados = loadCredentials(arquivo).senhasDiferentes;
        await this.tapOnSignUpContainerButton();
        await this.submitSignUpForm({
            email: dados.email,
            password: dados.senha,
            repeatPassword: dados.confirmarSenha,
        });
        return dados;
    }

    async signupComEmailInvalido(arquivo = 'signup_invalido.json') {
        const dados = loadCredentials(arquivo).emailInvalido;
        await this.tapOnSignUpContainerButton();
        await this.submitSignUpForm({
            email: dados.email,
            password: dados.senha,
            repeatPassword: dados.confirmarSenha,
        });
        return dados;
    }

    async signupComSenhaCurta(arquivo = 'signup_invalido.json') {
        const dados = loadCredentials(arquivo).senhaCurta;
        await this.tapOnSignUpContainerButton();
        await this.submitSignUpForm({
            email: dados.email,
            password: dados.senha,
            repeatPassword: dados.confirmarSenha,
        });
        return dados;
    }

    async loginComEmailInvalido(arquivo = 'login_invalido.json') {
        const dados = loadCredentials(arquivo).emailInvalido;
        await this.tapOnLoginContainerButton();
        await this.submitLoginForm({
            email: dados.email,
            password: dados.senha,
        });
        return dados;
    }

    async loginComSenhaCurta(arquivo = 'login_invalido.json') {
        const dados = loadCredentials(arquivo).senhaCurta;
        await this.tapOnLoginContainerButton();
        await this.submitLoginForm({
            email: dados.email,
            password: dados.senha,
        });
        return dados;
    }
}

export default new LoginPage();
