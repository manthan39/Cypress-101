export function sliderLocator(labelText) {
  return `//h4[contains(normalize-space(.), "${labelText}")]/following-sibling::div//input[@type="range"]`;
}

export function sliderValueBoxLocator(labelText) {
  return `//h4[contains(normalize-space(.), "${labelText}")]/following-sibling::div//output`;
}
