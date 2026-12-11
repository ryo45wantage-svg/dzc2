describe("Главная страница QAMID", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.fixture("selectors").as("selectors");
  });

  it("должна корректно отображать список фильмов", function () {
    cy.get(this.selectors.mainPage.movieCard)
      .should("have.length.greaterThan", 0)
      .and("be.visible");

    cy.get(this.selectors.mainPage.movieTitle)
      .first()
      .invoke("text")
      .should("not.be.empty");
  });
});
