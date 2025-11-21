class LoginPage {
    elements = {
        loginEmail: () => cy.get('[data-qa="login-email"]'),
        loginPassword: () => cy.get('[data-qa="login-password"]'),
        loginBtn: () => cy.get('[data-qa="login-button"]'),
    };
    userLogin(email, password) {
        this.elements.loginEmail().type(email);
        this.elements.loginPassword().type(password);
        this.elements.loginBtn().click();
    }
}
module.exports = new LoginPage();
