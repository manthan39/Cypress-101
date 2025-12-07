import { sliderLocator, sliderValueBoxLocator } from '../locators/DragDropLocators';

class DragDropSlidersPage {

  slider(labelText) {
    return cy.xpath(sliderLocator(labelText)).first();
  }

  valueBox(labelText) {
    return cy.xpath(sliderValueBoxLocator(labelText)).first();
  }

  /**
   * Moves the slider to the target value and verifies the label updates.
   * This version uses the native HTMLInputElement value setter plus
   * bubbling input/change events so that React / page JS picks up the change.
   */
setSliderTo(labelText, targetValue) {
  const value = Number(targetValue);

  this.slider(labelText).then(($el) => {
    const slider = $el[0];

    cy.window().then((win) => {
      const nativeSetter = Object.getOwnPropertyDescriptor(win.HTMLInputElement.prototype, "value").set;
      nativeSetter.call(slider, value);

      slider.dispatchEvent(new win.Event("input", { bubbles: true }));
      slider.dispatchEvent(new win.Event("change", { bubbles: true }));
    });
  });

  // Retry assertion until UI updates
  this.valueBox(labelText)
    .should(($output) => {
      const text = $output.text().trim();
      expect(text).to.eq(String(value));
    });
}
}
export default DragDropSlidersPage;
