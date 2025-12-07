import "cypress-axe";
import "cypress-audit/commands";
import "@shelex/cypress-allure-plugin";
require("cypress-xpath");

Cypress.on('uncaught:exception', (err, runnable) => {
  return false; // Prevent Cypress from failing test
});
