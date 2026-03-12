
import { LoginPage } from '../pages/LoginPage';

let users: any;


describe('Login Module', () => {

  before(() => {
    cy.fixture('users').then((data) => {
      users = data;
    });
  });

  beforeEach(() => {
    const loginPage = new LoginPage();
    loginPage.goto();
  });

  // --- Happy Path ---
  it('TC-LOG-001: Login with valid credentials', () => {
    const loginPage = new LoginPage();
    loginPage.login(users.standard.username, users.standard.password);
    loginPage.expectLoginSuccess();
  });

  // --- Negative Cases ---
  it('TC-LOG-002: Login with locked out user', () => {
    const loginPage = new LoginPage();
    loginPage.login(users.locked.username, users.locked.password);
    loginPage.expectErrorMessage(users.errorMessages.lockedUser);
  });

  it('TC-LOG-003: Login with wrong password', () => {
    const loginPage = new LoginPage();
    loginPage.login(users.standard.username, 'wrong_password');
    loginPage.expectErrorMessage(users.errorMessages.wrongPassword);
  });

  it('TC-LOG-004: Login with empty username', () => {
    const loginPage = new LoginPage();
    loginPage.login('', users.standard.password);
    loginPage.expectErrorMessage(users.errorMessages.emptyUsername);
  });

  it('TC-LOG-005: Login with empty password', () => {
    const loginPage = new LoginPage();
    loginPage.login(users.standard.username, '');
    loginPage.expectErrorMessage(users.errorMessages.emptyPassword);
  });

});