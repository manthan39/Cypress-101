# Cypress 13 POM Advanced Framework (Local + LambdaTest)

This repository contains a **Page Object Model (POM)** based Cypress 13 framework
for the LambdaTest Cypress 101 style assignment, enhanced with:

- ✅ POM (separate locators, page classes, and test classes)
- ✅ Local & LambdaTest Cloud execution (parallel)
- ✅ Mochawesome reporting (default)
- ✅ Allure reporting (optional)
- ✅ Accessibility checks via `cypress-axe`
- ✅ Performance metrics via `cypress-audit` (Lighthouse)
- ✅ Retries on flaky tests
- ✅ Multi-environment support (`qa`, `uat`, `prod`)
- ✅ Gitpod support for one-click cloud dev environment

---

## 🧬 Project Structure

```text
cypress/
 ├─ e2e/
 │   └─ tests/
 │        sliderTest.cy.js
 │        inputFormTest.cy.js
 ├─ pages/
 │    sliderPage.js
 │    inputFormPage.js
 ├─ locators/
 │    sliderLocators.js
 │    inputFormLocators.js
 └─ support/
      e2e.js

config/
 └─ lambdatest-config.json

test-results/
  ├─ mochawesome/        # JSON + HTML merged report
  └─ allure-results/     # Raw allure data (created at runtime)
```

---

## 🚀 Setup

```bash
npm install
```

---

## ▶ Run Tests Locally

### Open Cypress GUI

```bash
npm run cy:open
```

Then choose:

- `cypress/e2e/tests/sliderTest.cy.js`
- `cypress/e2e/tests/inputFormTest.cy.js`

### Run headless (default env = qa)

```bash
npm run cy:run
```

### Run with specific environment

```bash
npm run cy:run:qa
npm run cy:run:uat
npm run cy:run:prod
# or
npx cypress run --env env=uat
```

> All environments currently point to:
> `https://www.lambdatest.com/selenium-playground`

---

## ☁ Run Tests on LambdaTest (Parallel)

1. Open `config/lambdatest-config.json`
2. Replace placeholders with your real credentials:

```json
"lambdatest_auth": {
  "username": "<<YOUR_USERNAME>",
  "access_key": "<<YOUR_ACCESS_KEY>>"
}
```

3. Run:

```bash
npm run lt:run
```

This will:

- Run both tests in **parallel** (`parallels: 2`)
- On:
  - Windows 10 / Chrome 128
  - macOS Catalina / Edge 126

---

## 📊 Reports

### Mochawesome (Primary)

After running tests:

```bash
npm run report:merge
npm run report:html
```

Reports will be in:

```text
test-results/mochawesome/html/index.html
```

Open `index.html` in a browser.

### Allure (Secondary)

Allure raw results will be stored in:

```text
test-results/allure-results/
```

To generate the HTML report:

```bash
npm run report:allure
```

Then open:

```text
test-results/allure-report/index.html
```

> Note: You must have the Allure CLI installed globally or use npx allure if available.

---

## 🌐 Gitpod Support

To run this project in Gitpod:

1. Push this project to a GitHub repo.
2. Open a URL like:

   `https://gitpod.io/#<YOUR_GITHUB_REPO_URL>`

Gitpod will:

- Use `.gitpod.yml`
- Install dependencies
- Be ready to run Cypress via terminal.

---

## 🧪 Scenario Mapping

### Test Scenario 1 - Slider

- File: `cypress/e2e/tests/sliderTest.cy.js`
- Page: `cypress/pages/sliderPage.js`
- Locators: `cypress/locators/sliderLocators.js`

**Flow:**
1. Open Selenium Playground
2. Navigate to **Drag & Drop Sliders**
3. Move slider labeled **Default value 15** to **95**
4. Validate the displayed value is **95**

### Test Scenario 2 - Input Form

- File: `cypress/e2e/tests/inputFormTest.cy.js`
- Page: `cypress/pages/inputFormPage.js`
- Locators: `cypress/locators/inputFormLocators.js`

**Flow:**
1. Viewport set to **Samsung Note 9**
2. Open Selenium Playground
3. Click **Input Form Submit**
4. Run **axe accessibility audit**
5. Fill in all mandatory fields
6. Submit the form
7. Validate message:

   > "Thanks for contacting us, we will get back to you shortly."

8. Run **Lighthouse performance audit** via `cypress-audit`

---

## 🔁 Retries

The project is configured with:

```js
retries: {
  runMode: 2,
  openMode: 0
}
```

So in `cypress run` mode, each failed test will retry up to **2 times**.

---

You can now import this folder into **VS Code**, run tests locally,
run them on **LambdaTest**, and generate beautiful **Mochawesome + Allure** reports.