const { defineConfig } = require("cypress");
const { lighthouse, prepareAudit } = require("cypress-audit");
const allureWriter = require("@shelex/cypress-allure-plugin/writer");

function resolveBaseUrl(envName) {
  // All currently point to same URL as per user request
  const url = "https://www.lambdatest.com/selenium-playground";
  return url;
}

module.exports = defineConfig({
  reporter: "mochawesome",
  reporterOptions: {
    reportDir: "test-results/mochawesome",
    overwrite: false,
    html: true,
    json: true,
    charts: true,
    embeddedScreenshots: true
  },
  retries: {
    runMode: 2,
    openMode: 0
  },
  e2e: {
    baseUrl: "https://www.lambdatest.com/selenium-playground",
    video: true,
    screenshotOnRunFailure: true,
    trashAssetsBeforeRuns: false,
    defaultCommandTimeout: 10000,
    viewportWidth: 1366,
    viewportHeight: 768,
    setupNodeEvents(on, config) {
      // Multi-env support
      const currentEnv = config.env.env || "qa";
      config.baseUrl = resolveBaseUrl(currentEnv);

      // cypress-audit / lighthouse
     if (!process.env.LT_CLOUD_RUN){
      on("before:browser:launch", (browser = {}, launchOptions) => {
        prepareAudit(launchOptions);
        return launchOptions;
      });
    }

      on("task", {
        lighthouse: lighthouse()
      });

      // Allure writer
      allureWriter(on, config);

      return config;
    },
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: "cypress/support/e2e.js"
  },
  env: {
    allure: true
  }
});