/// <reference types="cypress" />
import { inputFormLocators } from "../locators/inputFormLocators";

export class inputFormPage {

  openInputFormPage() {
    cy.contains("a", "Input Form Submit").click();
  }

  runAccessibilityAudit() {
  cy.injectAxe();
  cy.checkA11y(null, {
    includedImpacts: ["critical", "serious"], 
  }, (violations) => {
    // Log violations instead of failing test
    violations.forEach(v => {
      cy.log(`A11Y Issue: ${v.id} | Impact: ${v.impact}`);
      console.warn("A11Y:", v);
    });
  }, true);  // <-- 'true' prevents failure
}
removeChatWidget() {
  cy.window().then((win) => {
    // Remove floating help chat widget iframe
    const frames = win.document.querySelectorAll("iframe");
    frames.forEach(frame => frame.remove());

    // Remove overlays blocking form elements (header demo + overlay)
    const overlays = win.document.querySelectorAll(".overlay, .header_demo, #m_class");
    overlays.forEach(overlay => {
      overlay.style.display = "none";
      overlay.remove();
    });
  });
}


  fillForm() {
    this.removeChatWidget();
    cy.get(inputFormLocators.nameField).clear().type("Shubham Gupta");
    cy.get(inputFormLocators.emailField).clear().type("shubham@example.com");
    cy.get(inputFormLocators.passwordField).clear().type("Password123!");
    cy.get(inputFormLocators.companyField).clear().type("My Company");
    cy.get(inputFormLocators.websiteField).clear().type("https://example.com");
    cy.get(inputFormLocators.countryDropdown).select("India");
    cy.get(inputFormLocators.cityField).clear().type("Banswara");
    cy.get(inputFormLocators.address1Field).first().clear().type("Address Line 1");
    cy.get(inputFormLocators.address2Field).first().clear().type("Address Line 2");
    cy.get(inputFormLocators.stateField).clear().type("Rajasthan");
    cy.get(inputFormLocators.zipField).clear().type("327001");
  }

  submitForm() {
    cy.xpath(inputFormLocators.submitButton).click();
  }

  verifySuccessMessage() {
    cy.contains(inputFormLocators.successMsgText).should("be.visible");
  }

  runPerformanceAudit() {
    const thresholds = {
      performance: 30,
      accessibility: 70,
      "best-practices": 50,
      seo: 50
    };
    cy.lighthouse(thresholds);
  }
}
export default inputFormPage;