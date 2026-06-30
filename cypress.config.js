const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://ebac-agenda-contatos-tan.vercel.app",
    setupNodeEvents(on, config) {
      // implementar listeners de eventos do node aqui, se necessário
    },
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 8000,
    video: false,
  },
});
