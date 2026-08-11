import BasePage from './BasePage.js';

class SwipePage extends BasePage {
    constructor() {
        super('~Swipe-screen');
    }

    get logo() {
        return $('~WebdriverIO logo');
    }
}

export default new SwipePage();
