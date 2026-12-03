const { defineConfig } = require('cypress');

// Read-only checks against the deployed site; CYPRESS_BASE_URL overrides the default.
module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://fanshaweoerdesign.github.io/BoxChartBuilder/',
    specPattern: 'cypress/live/**/*.live.cy.js',
    supportFile: false,
  },
});
