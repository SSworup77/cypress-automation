const loginPage = require("../pages/login.page");

describe("Login test", () => {
    let userData;
    before(() => {
        cy.fixture("userCredentials.json").then((data) => {
            userData = data;
        });
    });
    beforeEach(() => {
        cy.visit("/");
    });
    it("should navigate to the login/signup page", () => {
        cy.get('a[href*="login"]').click();
        cy.url().should("include", "/login");
    });
    it("should login with valid credentials", () => {
        cy.get('a[href*="login"]').click();
        loginPage.userLogin(userData.validUser.email, userData.validUser.password);
        cy.get(".fa-user").should("be.visible");
    });
    it("should not login with invalid credentials", () => {
        cy.get('a[href*="login"]').click();
        loginPage.userLogin(userData.invalidUser.email, userData.invalidUser.password);
        cy.get("p").contains("Your email or password is incorrect!").should("be.visible");
    });
});
