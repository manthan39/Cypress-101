/// <reference types="cypress" />
import { HomeLocators } from '../locators/HomePageLocator';

class HomePage {

  goto() {
    cy.visit(HomeLocators.homeUrl);
    cy.url().should('include', 'selenium-playground');
  }
  gotmobile(){
    cy.visit(HomeLocators.homeUrl);
    cy.url().should('include', 'selenium-playground');
    cy.viewport('samsung-note9');

  }

  openDragDropSliders() {
    cy.get(HomeLocators.dragDropSlidersLink).click();
    cy.url().should('include', 'drag-drop-range-sliders-demo');
  }

  openInputFormSubmit() {
    cy.get(HomeLocators.inputFormSubmitLink).click();
    cy.url().should('include', 'input-form-demo');
  }
}

export default HomePage;
