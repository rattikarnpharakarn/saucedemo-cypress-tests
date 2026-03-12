
/// <reference types="cypress" />

export class LoginPage {


  goto() {
    cy.visit('/');

  }

  fillUsername(username: string) {
    if (username) {

        cy.get('#user-name').type(username);
    }
  }

  fillPassword(password: string) {
    if (password){

        cy.get('#password').type(password);
    }
  }

  clickLogin() {
    cy.get('#login-button').click();
  }

  login(username: string, password: string) {
    this.fillUsername(username);
    this.fillPassword(password);
    this.clickLogin();
  }


  expectLoginSuccess() {
    cy.url().should('include', '/inventory');

  }

  expectErrorMessage(message: string) {
    cy.get('[data-test="error"]').should('have.text', message);
  }
}