import HomePage from '../../pages/HomePage';
import DragDropSlidersPage from '../../pages/dragDropSlidersPage'

describe('Scenario 2: Drag & Drop slider to 95', () => {
  const home = new HomePage();
  const slidersPage = new DragDropSlidersPage();

  it('should set the slider "Default value 15" to 95', () => {
    // Navigate to home
    home.goto();

    // Open Drag & Drop Sliders page
    home.openDragDropSliders();

    // Set the slider value
slidersPage.setSliderTo('Default value 15', 95);
  });
});
