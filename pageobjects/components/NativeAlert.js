const SELECTORS = {
    ANDROID: {
        ALERT_TITLE: '*//android.widget.TextView[@resource-id="com.wdiodemoapp:id/alert_title"]',
        ALERT_MESSAGE: '*//android.widget.TextView[@resource-id="android:id/message"]',
        ALERT_BUTTON: '*//android.widget.Button[@text="{BUTTON_TEXT}"]',
    },
    IOS: {
        ALERT: '-ios predicate string:type == \'XCUIElementTypeAlert\'',
    },
};

export default class NativeAlert {
    static async waitForIsShown(isShown = true) {
        const selector = driver.isAndroid
            ? SELECTORS.ANDROID.ALERT_TITLE
            : SELECTORS.IOS.ALERT;

        return $(selector).waitForExist({
            timeout: 11000,
            reverse: !isShown,
        });
    }

    static async tapOnButtonWithText(buttonText) {
        const buttonSelector = driver.isAndroid
            ? SELECTORS.ANDROID.ALERT_BUTTON.replace('{BUTTON_TEXT}', buttonText.toUpperCase())
            : `~${buttonText}`;

        await $(buttonSelector).click();
    }

    static async text() {
        if (driver.isIOS) {
            return $(SELECTORS.IOS.ALERT).getText();
        }

        const title = await $(SELECTORS.ANDROID.ALERT_TITLE).getText();
        const message = await $(SELECTORS.ANDROID.ALERT_MESSAGE).getText();
        return `${title}\n${message}`;
    }

    static async validarEFechar(textoEsperado, botao = 'OK') {
        await this.waitForIsShown();
        await expect(await this.text()).toContain(textoEsperado);
        await this.tapOnButtonWithText(botao);
        await this.waitForIsShown(false);
    }
}
