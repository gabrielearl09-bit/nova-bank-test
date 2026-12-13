import type {Page, Locator} from "playwright/test";

export class TransferPage {
    readonly page: Page

    // Locators
    readonly transferTypeDropdown: Locator;
    readonly searchRecipientInput: Locator;
    readonly findAccountButton: Locator;
    readonly recipientInput: Locator;
    readonly amountInput: Locator;
    readonly transferButton: Locator;
    readonly saveRecipientButton: Locator;

    constructor(page: Page){
        this.page = page;

        // Locators
        this.transferTypeDropdown = page.getByLabel('TypeSame bankOther bankE-');
        this.searchRecipientInput = page.getByRole('textbox', { name: 'Search recipient' });
        this.findAccountButton = page.getByRole('button', { name: 'Find by account, mobile or' });
        this.recipientInput = page.getByRole('textbox', { name: 'Recipient account number' });
        this.amountInput = page.getByRole('spinbutton', { name: 'Amount (PHP)' });
        this.transferButton = page.locator('#payment').getByRole('button', { name: 'Transfer' });
        this.saveRecipientButton = page.getByRole('button', { name: 'Save recipient' });

    }
}