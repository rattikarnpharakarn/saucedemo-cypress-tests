# Cypress Login Test Suite

E2E Automation tests for [Sauce Demo](https://www.saucedemo.com) using Cypress + TypeScript

## 🛠️ Tools
- Cypress
- TypeScript
- Page Object Model

## 📁 Project Structure
```
cypress-tests/
├── cypress/
│   ├── e2e/
│   │   └── login.cy.ts       ← test cases
│   ├── fixtures/
│   │   └── users.json        ← test data
│   ├── pages/
│   │   └── LoginPage.ts      ← Page Object Model
│   └── support/
│       ├── commands.ts
│       └── e2e.ts
├── cypress.config.ts         ← config
└── tsconfig.json
```

## 🚀 How to Run
```bash
# Install dependencies
npm install

# Run all tests headless
npx cypress run

# Open Cypress UI
npx cypress open

# Run specific file
npx cypress run --spec cypress/e2e/login.cy.ts
```

## 📋 Test Cases
| TC ID | Test Case | Status |
|-------|-----------|--------|
| TC-LOG-001 | Login with valid credentials | ✅ Pass |
| TC-LOG-002 | Login with locked out user | ✅ Pass |
| TC-LOG-003 | Login with wrong password | ✅ Pass |
| TC-LOG-004 | Login with empty username | ✅ Pass |
| TC-LOG-005 | Login with empty password | ✅ Pass |

