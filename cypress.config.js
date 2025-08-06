const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // you can add tasks or plugins here if needed
    },
    baseUrl: 'https://www.saucedemo.com',
    specPattern: "cypress/e2e/**/*.cy.js"
  },
  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'cypress/reports',
    overwrite: false,
    html: false,
    json: true
  }
});

