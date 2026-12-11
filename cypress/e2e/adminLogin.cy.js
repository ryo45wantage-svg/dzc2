describe("Логин в админку QAMID", () => {
  beforeEach(() => {
    cy.visit("/admin");
    cy.fixture("selectors").as("selectors");
    cy.fixture("auth").as("authData");
  });

  it("Happy path: успешный вход с валидными данными", function () {
    cy.get(this.selectors.loginPage.emailInput).type(
      this.authData.validUser.email,
    );
    cy.get(this.selectors.loginPage.passwordInput).type(
      this.authData.validUser.password,
    );
    cy.get(this.selectors.loginPage.submitButton).click();

    cy.contains("Управление залами", { timeout: 10000 }).should("be.visible");
  });

  it("Sad path: ошибка при неверных данных", function () {
    cy.get(this.selectors.loginPage.emailInput).type(
      this.authData.invalidUser.email,
    );
    cy.get(this.selectors.loginPage.passwordInput).type(
      this.authData.invalidUser.password,
    );
    cy.get(this.selectors.loginPage.submitButton).click();

    cy.url({ timeout: 10000 }).should("include", "authorization.php");
    cy.contains("Управление залами").should("not.exist");
  });
});
