import { title } from 'process';

export class AmazonHomePage {
  constructor(page) {
    this.page = page;
    this.searchField = page.getByPlaceholder('Search Amazon');
    this.searchbutton = page.locator('.nav-search-submit nav-bluebeacon');
    this.addtocart = page.getByTestId('a-autoid-0-announce');
  }
  async goto(url) {
    await this.page.goto(url);
  }
  async AmazonHome() {
    await this.searchField.click();
    await this.searchField.fill('Sketch books');
    page.on('dialog', async (dialog) => {
      await dialog.dismiss();
    });
    await this.searchField.selectOption('sketch book for kids');
    await this.searchbutton.click();
    await this.addtocart.click();
  }
}
