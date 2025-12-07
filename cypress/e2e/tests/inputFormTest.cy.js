import HomePage from "../../pages/HomePage";
import inputFormPage, { InputFormPage } from "../../pages/inputFormPage";

describe("Test Scenario 2 - Input Form using POM", () => {
  const home = new HomePage();
  const form = new inputFormPage();

  it("Runs accessibility, fills form, submits, checks message & performance", () => {

    home.gotmobile();
    form.openInputFormPage();
    form.runAccessibilityAudit();
    form.fillForm();
    form.submitForm();
    form.verifySuccessMessage();
    form.runPerformanceAudit();
  });
});
