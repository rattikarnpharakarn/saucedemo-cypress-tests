import { defineConfig } from "cypress";

export default defineConfig({
  allowCypressEnv: false,

  e2e: {
    baseUrl: 'https://www.saucedemo.com',


    specPattern: 'cypress/e2e/**/*.cy.ts',


    viewportWidth: 1280,
    viewportHeight: 720,


    setupNodeEvents(on, config) {

    },
  },
});