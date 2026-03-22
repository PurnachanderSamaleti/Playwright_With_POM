export class RegisterFormPage {
  constructor(page) {
    this.page = page;

    this.JoinLink = page.locator('text=Join now');
    this.FirstNameInput = page.getByTestId('text-input-First Name');
    this.LastNameInput = page.getByTestId('text-input-Last Name');
    this.UserNameInput = page.getByTestId('text-input-Username');
    this.EmailInput = page.getByTestId('email-input-Email');
    this.PasswordInput = page.getByPlaceholder('Choose password');
    this.ConfirmPasswrordInput = page.getByTestId(
      'password-input-Password Confirmation',
    );
    this.Checkbox1 = page.getByTestId('consentedToTerms');
    this.Checkbox2 = page.getByTestId('consentedToCallMessage');
    this.SubmitButton = page.getByTestId('button-default').nth(1);
  }

  async goto(url) {
    await this.page.goto(url);
  }

  async fillform(firstname, lastname, username, email, password, confirmpassword, checkbox1, checkbox2, submitbutton) {
    await this.FirstNameInput.fill(firstname);
    await this.LastNameInput.fill(lastname);
    await this.UserNameInput.fill(username);
    await this.EmailInput.fill(email);
    await this.PasswordInput.fill(password);
    await this.ConfirmPasswrordInput.fill(confirmpassword);
    await this.Checkbox1.check(checkbox1);
    await this.Checkbox2.check(checkbox2);
    await this.SubmitButton.click(submitbutton);
  }
}

// module.exports = RegisterFormPage;
