export default class BasePage {
    constructor(selector) {
        this.selector = selector;
    }

    get screen() {
        return $(this.selector);
    }

    async waitForIsShown(isShown = true) {
        return this.screen.waitForDisplayed({
            reverse: !isShown,
        });
    }
}
