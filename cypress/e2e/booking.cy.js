describe("Бронирование билета в QAMID", () => {
  let movieName;
  let hallName;

  before(() => {
    cy.fixture("selectors").then((selectors) => {
      cy.fixture("auth").then((auth) => {
        cy.visit("/admin");
        cy.get(selectors.loginPage.emailInput).type(auth.validUser.email);
        cy.get(selectors.loginPage.passwordInput).type(auth.validUser.password);
        cy.get(selectors.loginPage.submitButton).click();

        cy.contains("Управление залами").should("be.visible");

        cy.get(selectors.adminPage.hallTitle)
          .first()
          .invoke("text")
          .then((text) => {
            hallName = text.trim();
            cy.log("Название зала из админки:", hallName);
          });

        cy.get(selectors.adminPage.movieTitle)
          .first()
          .invoke("text")
          .then((text) => {
            movieName = text.trim();
            cy.log("Название фильма из админки:", movieName);
          });
      });
    });
  });

  it("должен успешно забронировать билет на фильм из админки", () => {
    cy.fixture("selectors").then((selectors) => {
      cy.visit("/");

      cy.contains(selectors.mainPage.movieCard, movieName).click();

      cy.get(selectors.mainPage.sessionTime).first().click();

      cy.contains(hallName).should("be.visible");

      cy.get(selectors.bookingPage.seat).first().click();

      cy.get(selectors.bookingPage.bookButton).click();

      cy.get(selectors.bookingPage.successMessage).should("be.visible");
      cy.contains("Вы выбрали билеты").should("be.visible");
    });
  });
});
