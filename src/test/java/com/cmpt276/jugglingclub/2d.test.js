// Read Jest documentation to try to do the testing. https://jestjs.io/docs/getting-started
// To try to do some testing with DOM: https://dev.to/snowleo208/things-i-learned-after-writing-tests-for-js-and-html-page-4lja

// use of AI (ChatGpt) to understand errors and fix my first test case - 'Display mode after user selection' - because it was my first time writting test cases using Jest. I described my error, or paste the error message, and tried to describe what I was trying to achieve instead of pasting my code to its chatbox. - November 13th, 2026


// required to install for testing (https://jestjs.io/docs/getting-started): npm install --save-dev jest
// required to install for DOM manipulation (https://jestjs.io/docs/tutorial-jquery): install jsdom 
// required to install for usages of Canvas (https://www.npmjs.com/package/canvas): install npm install canvas for testing

import { initializeMain, current, currentMov, hidding, canvasBall, svgMovStaffBall, canvasRing, bodyButton2 } from '../../../../../main/resources/static/2d-sim/moving.js';

const fs = require('fs');
const path = require('path');


beforeEach(() => {
    const html = fs.readFileSync(path.resolve(__dirname, '../../../../../main/resources/templates/2d-sim/2dsim.html'), 'utf8');

    document.documentElement.innerHTML = html;

    const cssStyle = fs.readFileSync(
        path.resolve(__dirname, '../../../../../main/resources/static/2d-sim/style.css'),
        'utf8'
    );
    const style1 = document.createElement("style");
    style1.textContent = cssStyle;
    document.head.appendChild(style1);

    const cssMoving = fs.readFileSync(
        path.resolve(__dirname, '../../../../../main/resources/static/2d-sim/moving.css'),
        'utf8'
    );
    const style2 = document.createElement("style");
    style2.textContent = cssMoving;
    document.head.appendChild(style2);
    

    jest.resetModules();

    require('../../../../../main/resources/static/2d-sim/speed.js');
    require('../../../../../main/resources/static/2d-sim/sim.js');
    require('../../../../../main/resources/static/2d-sim/controls.js');

    initializeMain();
})

test('hidding function for still display', () => {
    const canvasBall = document.getElementById("canvas_ball");
    
    expect(canvasBall).not.toBeNull();

    canvasBall.style.display = "none";

    const previousDisplay = current;
    hidding(current, canvasBall);
    expect(canvasBall.style.display).toBe('block');
    expect(current).toBe(canvasBall);
    expect(previousDisplay.style.display).toBe('none');

})

test('hidding function for moving display', () => {
    const canvasStaffBallMov = document.getElementById("canvas_staff_ball_moving");

    expect(canvasStaffBallMov).not.toBeNull();

    canvasStaffBallMov.style.display = "none";

    const previousDisplayMoving = currentMov;
    const previousDisplay = current;
    hidding(currentMov, canvasStaffBallMov, true);
    expect(canvasStaffBallMov.style.display).toBe('block');
    expect(currentMov).toBe(canvasStaffBallMov);
    expect(current).toBe(previousDisplay);
    expect(previousDisplayMoving.style.display).toBe('none');

})

test('changeStaff function', () => {
    const staffButton = document.getElementById("staff-button");
    let staffOption = document.getElementById("staff-option");
    const stillStaffBallSvg = document.getElementById("staff_still_ball");
    const stillStaffCylinderSvg = document.getElementById("staff_still_cylinder");
    const svgMovStaffBall = document.getElementById("staff_moving_ball");
    const svgMovStaffCylinder = document.getElementById("staff_moving_cylinder");

    expect(staffButton).not.toBeNull();
    expect(stillStaffBallSvg).not.toBeNull();
    expect(stillStaffCylinderSvg).not.toBeNull();
    expect(svgMovStaffBall).not.toBeNull();
    expect(svgMovStaffCylinder).not.toBeNull();

    stillStaffBallSvg.style.display = "none";
    stillStaffCylinderSvg.style.display = "none";
    svgMovStaffBall.style.display = "none";
    svgMovStaffCylinder.style.display = "none";
    const previousDisplay = current;
    const previousDisplayMoving = currentMov;

    
    // Changing the cylinder staff to a ball staff
    staffOption.value = "ball";
    staffButton.click();
    expect(stillStaffBallSvg.style.display).toBe('block');
    expect(previousDisplay.style.display).toBe('none');
    expect(svgMovStaffBall.style.display).toBe('block');
    expect(previousDisplayMoving.style.display).toBe('none');

    // Changing the ball staff to a cylinder staff
    staffOption.value = "cylinder";
    staffButton.click();
    expect(stillStaffCylinderSvg.style.display).toBe('block');
    expect(stillStaffBallSvg.style.display).toBe('none');
    expect(svgMovStaffCylinder.style.display).toBe('block');
    expect(svgMovStaffBall.style.display).toBe('none');
})

test('Change between all the props for the plain color',() => {
    const propButton = document.getElementById("prop-button");
    const prop = document.getElementById("prop-options");
    const movingSection = document.getElementById("moving");
    const stillStaffBallSvg = document.getElementById("staff_still_ball");
    const stillStaffCylinderSvg = document.getElementById("staff_still_cylinder");
    const svgMovStaffBall = document.getElementById("staff_moving_ball");
    const svgMovStaffCylinder = document.getElementById("staff_moving_cylinder");
    const svgMovPoi = document.getElementById("poi_moving");
    const svgStill = document.getElementById("svg_still");
    const svgMov = document.getElementById("svg_moving");
    const stillBallSvg = document.getElementById("ball_still");
    const stillRingSvg = document.getElementById("ring_still");
    const stillPoiSvg = document.getElementById("poi_still");

    expect(propButton).not.toBeNull();
    expect(prop).not.toBeNull();
    expect(movingSection).not.toBeNull();
    expect(stillStaffBallSvg).not.toBeNull();
    expect(stillStaffCylinderSvg).not.toBeNull();
    expect(svgMovStaffBall).not.toBeNull();
    expect(svgMovStaffCylinder).not.toBeNull();
    expect(svgMovPoi).not.toBeNull();
    expect(svgStill).not.toBeNull();
    expect(svgMov).not.toBeNull();
    expect(stillBallSvg).not.toBeNull();
    expect(stillRingSvg).not.toBeNull();
    expect(stillPoiSvg).not.toBeNull();

    prop.value = "club";
    propButton.click();
    expect(movingSection.style.display).toBe('block');
    expect(svgStill.style.display).toBe('block');
    expect(svgMov.style.display).toBe('block');
    expect(getComputedStyle(stillStaffBallSvg).display).toBe('none');
    expect(getComputedStyle(stillStaffCylinderSvg).display).toBe('none');
    expect(getComputedStyle(svgMovStaffBall).display).toBe('none');
    expect(getComputedStyle(svgMovStaffCylinder).display).toBe('none');
    expect(getComputedStyle(svgMovPoi).display).toBe('none');
    expect(getComputedStyle(stillBallSvg).display).toBe('none');
    expect(getComputedStyle(stillRingSvg).display).toBe('none');
    expect(getComputedStyle(stillPoiSvg).display).toBe('none');

    prop.value = "ball";
    propButton.click();
    expect(movingSection.style.display).toBe('none');
    expect(svgStill.style.display).toBe('none');
    expect(svgMov.style.display).toBe('block');     // Previous prop was club and the ball only has a static view, thus the moving division is hidden but the previous moving object is still "visible" inside the hidden moving division
    expect(getComputedStyle(stillStaffBallSvg).display).toBe('none');
    expect(getComputedStyle(stillStaffCylinderSvg).display).toBe('none');
    expect(getComputedStyle(svgMovStaffBall).display).toBe('none');
    expect(getComputedStyle(svgMovStaffCylinder).display).toBe('none');
    expect(getComputedStyle(svgMovPoi).display).toBe('none');
    expect(stillBallSvg.style.display).toBe('block');
    expect(getComputedStyle(stillRingSvg).display).toBe('none');
    expect(getComputedStyle(stillPoiSvg).display).toBe('none');


    prop.value = "poi";
    propButton.click();
    expect(movingSection.style.display).toBe('block');
    expect(svgStill.style.display).toBe('none');
    expect(svgMov.style.display).toBe('none');
    expect(getComputedStyle(stillStaffBallSvg).display).toBe('none');
    expect(getComputedStyle(stillStaffCylinderSvg).display).toBe('none');
    expect(getComputedStyle(svgMovStaffBall).display).toBe('none');
    expect(getComputedStyle(svgMovStaffCylinder).display).toBe('none');
    expect(svgMovPoi.style.display).toBe('block');
    expect(stillBallSvg.style.display).toBe('none');
    expect(getComputedStyle(stillRingSvg).display).toBe('none');
    expect(stillPoiSvg.style.display).toBe('block');

    prop.value = "staff";
    propButton.click();
    expect(movingSection.style.display).toBe('block');
    expect(svgStill.style.display).toBe('none');
    expect(svgMov.style.display).toBe('none');
    expect(getComputedStyle(stillStaffCylinderSvg).display).toBe('none');
    expect(stillStaffBallSvg.style.display).toBe('block');
    expect(getComputedStyle(svgMovStaffCylinder).display).toBe('none');
    expect(svgMovStaffBall.style.display).toBe('block');
    expect(svgMovPoi.style.display).toBe('none');
    expect(stillBallSvg.style.display).toBe('none');
    expect(getComputedStyle(stillRingSvg).display).toBe('none');
    expect(stillPoiSvg.style.display).toBe('none');

    prop.value = "ring";
    propButton.click();
    expect(movingSection.style.display).toBe('none');
    expect(svgStill.style.display).toBe('none');
    expect(svgMov.style.display).toBe('none');
    expect(stillStaffBallSvg.style.display).toBe('none');
    expect(getComputedStyle(stillStaffCylinderSvg).display).toBe('none');
    expect(svgMovStaffBall.style.display).toBe('block');    // Previous prop was staff and the ring only has a static view, thus the moving division is hidden but the previous moving object is still "visible" inside the hidden moving division
    expect(getComputedStyle(svgMovStaffCylinder).display).toBe('none');
    expect(svgMovPoi.style.display).toBe('none');
    expect(stillBallSvg.style.display).toBe('none');
    expect(stillRingSvg.style.display).toBe('block');
    expect(stillPoiSvg.style.display).toBe('none');
})

test('Display mode for the club after user selection', () => {
    const propButton = document.getElementById("prop-button");
    const prop = document.getElementById("prop-options");
    const button = document.getElementById("view-button");
    const movingSection = document.getElementById("moving");
    const svgStill = document.getElementById("svg_still");
    const svgMov = document.getElementById("svg_moving");
    const canvasStill = document.getElementById("canvas_still");
    const canvasMov = document.getElementById('canvas_moving');
    const option = document.getElementById("options");
    const img = document.getElementById("img");

    expect(button).not.toBeNull();
    expect(movingSection).not.toBeNull();
    expect(svgMov).not.toBeNull();
    expect(canvasMov).not.toBeNull();
    expect(svgStill).not.toBeNull();
    expect(canvasStill).not.toBeNull();
    expect(propButton).not.toBeNull();

    prop.value = "club";
    propButton.click();

    // Test function draw() from the clickedButton, 2 tests
    // Select 1 mode
    option.value = 'p1_8_air';
    button.click();

    expect(img.src).toContain('img/p1_8_air.png');
    // Ensure the Canvas club is displayed and the SVG club is hidden
    expect(movingSection.style.display).toBe('block');
    expect(canvasStill.style.display).toBe('block');
    expect(canvasMov.style.display).toBe('block');
    expect(svgStill.style.display).toBe('none');
    expect(svgMov.style.display).toBe('none');

    // Select a 2nd mode from a different page
    option.value = `p13_23_marvin's_mode`;
    button.click();    

    expect(img.src).toContain(`p13_23_marvin's_mode`);
    expect(movingSection.style.display).toBe('block');
    // Ensure the Canvas club is displayed and the SVG club is hidden
    // Test function hidding()
    expect(canvasStill.style.display).toBe('block');
    expect(canvasMov.style.display).toBe('block');
    expect(svgStill.style.display).toBe('none');
    expect(svgMov.style.display).toBe('none');
})

test('Display mode for the ball after user selection', () => {
    const propButton = document.getElementById("prop-button");
    const prop = document.getElementById("prop-options"); 
    const movingSection = document.getElementById("moving");
    const button = document.getElementById("view-button");
    const stillBallSvg = document.getElementById("ball_still");
    const canvasBall = document.getElementById('canvas_ball');
    const option = document.getElementById("options");
    const img = document.getElementById("img");

    expect(button).not.toBeNull();
    expect(movingSection).not.toBeNull();
    expect(stillBallSvg).not.toBeNull();
    expect(canvasBall).not.toBeNull();
    expect(propButton).not.toBeNull();

    prop.value = "ball";
    propButton.click();

    // Select 1 mode
    option.value = 'p1_8_air';
    button.click();

    expect(img.src).toContain('img/p1_8_air.png');
    expect(movingSection.style.display).toBe('none');
    expect(canvasBall.style.display).toBe('block');
    expect(stillBallSvg.style.display).toBe('none');

    // Select a 2nd mode from a different page
    option.value = `p13_23_marvin's_mode`;
    button.click();    

    expect(img.src).toContain(`p13_23_marvin's_mode`);
    expect(movingSection.style.display).toBe('none');
    expect(canvasBall.style.display).toBe('block');
    expect(stillBallSvg.style.display).toBe('none');
})

test('Display mode for the ring after user selection', () => {
    const propButton = document.getElementById("prop-button");
    const prop = document.getElementById("prop-options");
    const movingSection = document.getElementById("moving");
    const button = document.getElementById("view-button");
    const stillRingSvg = document.getElementById("ring_still");
    const canvasRing = document.getElementById('canvas_ring');
    const option = document.getElementById("options");
    const img = document.getElementById("img");

    expect(button).not.toBeNull();
    expect(movingSection).not.toBeNull();
    expect(stillRingSvg).not.toBeNull();
    expect(canvasRing).not.toBeNull();
    expect(propButton).not.toBeNull();

    prop.value = "ring";
    propButton.click();

    // Select 1 mode
    option.value = 'p1_8_air';
    button.click();

    expect(img.src).toContain('img/p1_8_air.png');
    expect(canvasRing.style.display).toBe('block');
    expect(stillRingSvg.style.display).toBe('none');

    // Select a 2nd mode from a different page
    option.value = `p13_23_marvin's_mode`;
    button.click();    

    expect(img.src).toContain(`p13_23_marvin's_mode`);
    expect(canvasRing.style.display).toBe('block');
    expect(stillRingSvg.style.display).toBe('none');
})


test('Display mode for the poi after user selection', () => {
    const propButton = document.getElementById("prop-button");
    const prop = document.getElementById("prop-options");
    const button = document.getElementById("view-button");
    const movingSection = document.getElementById("moving");
    const stillPoiSvg = document.getElementById("poi_still");
    const svgMovPoi = document.getElementById("poi_moving");
    const canvasPoi = document.getElementById("canvas_poi");
    const canvasPoiMov = document.getElementById('canvas_poi_moving');
    const option = document.getElementById("options");
    const img = document.getElementById("img");

    expect(button).not.toBeNull();
    expect(movingSection).not.toBeNull();
    expect(stillPoiSvg).not.toBeNull();
    expect(svgMovPoi).not.toBeNull();
    expect(canvasPoi).not.toBeNull();
    expect(canvasPoiMov).not.toBeNull();
    expect(propButton).not.toBeNull();

    prop.value = "poi";
    propButton.click();

    // Select 1 mode
    option.value = 'p1_8_air';
    button.click();

    expect(img.src).toContain('img/p1_8_air.png');
    expect(movingSection.style.display).toBe('block');
    expect(canvasPoi.style.display).toBe('block');
    expect(canvasPoiMov.style.display).toBe('block');
    expect(stillPoiSvg.style.display).toBe('none');
    expect(svgMovPoi.style.display).toBe('none');

    // Select a 2nd mode from a different page
    option.value = `p13_23_marvin's_mode`;
    button.click();    

    expect(img.src).toContain(`p13_23_marvin's_mode`);
    expect(movingSection.style.display).toBe('block');
    expect(canvasPoi.style.display).toBe('block');
    expect(canvasPoiMov.style.display).toBe('block');
    expect(stillPoiSvg.style.display).toBe('none');
    expect(svgMovPoi.style.display).toBe('none');
})


test('Display mode for the staff (ball and cylinder) after user selection', () => {
    const propButton = document.getElementById("prop-button");
    const prop = document.getElementById("prop-options");
    const button = document.getElementById("view-button");
    const movingSection = document.getElementById("moving");
    const stillStaffBallSvg = document.getElementById("staff_still_ball");
    const svgMovStaffBall = document.getElementById("staff_moving_ball");
    const canvasStaffBall = document.getElementById("canvas_staff_ball");
    const canvasStaffBallMov = document.getElementById('canvas_staff_ball_moving');
    const stillStaffCylinderSvg = document.getElementById("staff_still_cylinder");
    const svgMovStaffCylinder = document.getElementById("staff_moving_cylinder");
    const canvasStaffCylinder = document.getElementById("canvas_staff_cylinder");
    const canvasStaffCylinderMov = document.getElementById('canvas_staff_cylinder_moving');
    const staffButton = document.getElementById("staff-button");
    let staffOption = document.getElementById("staff-option");

    const option = document.getElementById("options");
    const img = document.getElementById("img");

    expect(button).not.toBeNull();
    expect(movingSection).not.toBeNull();
    expect(stillStaffBallSvg).not.toBeNull();
    expect(svgMovStaffBall).not.toBeNull();
    expect(canvasStaffBall).not.toBeNull();
    expect(canvasStaffBallMov).not.toBeNull();
    expect(stillStaffCylinderSvg).not.toBeNull();
    expect(svgMovStaffCylinder).not.toBeNull();
    expect(canvasStaffCylinder).not.toBeNull();
    expect(canvasStaffCylinderMov).not.toBeNull();
    expect(propButton).not.toBeNull();
    expect(staffButton).not.toBeNull();

    prop.value = "staff";
    propButton.click();

    // Test staff with ball ends
    staffOption.value = "ball";
    staffButton.click();

    // Select 1 mode
    option.value = 'p1_8_air';
    button.click();

    expect(img.src).toContain('img/p1_8_air.png');
    expect(movingSection.style.display).toBe('block');
    expect(canvasStaffBall.style.display).toBe('block');
    expect(canvasStaffBallMov.style.display).toBe('block');
    expect(stillStaffBallSvg.style.display).toBe('none');
    expect(svgMovStaffBall.style.display).toBe('none');

    // Select a 2nd mode from a different page
    option.value = `p13_23_marvin's_mode`;
    button.click();    

    expect(img.src).toContain(`p13_23_marvin's_mode`);
    expect(movingSection.style.display).toBe('block');
    expect(canvasStaffBall.style.display).toBe('block');
    expect(canvasStaffBallMov.style.display).toBe('block');
    expect(stillStaffBallSvg.style.display).toBe('none');
    expect(svgMovStaffBall.style.display).toBe('none');

    // change to a staff with cylinder ends
    staffOption.value = "cylinder";
    staffButton.click();

    // Select 1 mode
    option.value = 'p1_8_air';
    button.click();

    expect(img.src).toContain('img/p1_8_air.png');
    expect(movingSection.style.display).toBe('block');
    expect(canvasStaffCylinder.style.display).toBe('block');
    expect(canvasStaffCylinderMov.style.display).toBe('block');
    expect(stillStaffCylinderSvg.style.display).toBe('none');
    expect(svgMovStaffCylinder.style.display).toBe('none');

    // Select a 2nd mode from a different page
    option.value = `p13_23_marvin's_mode`;
    button.click();    

    expect(img.src).toContain(`p13_23_marvin's_mode`);
    expect(movingSection.style.display).toBe('block');
    expect(canvasStaffCylinder.style.display).toBe('block');
    expect(canvasStaffCylinderMov.style.display).toBe('block');
    expect(stillStaffCylinderSvg.style.display).toBe('none');
    expect(svgMovStaffCylinder.style.display).toBe('none');
})

test('Change the color for the handle and body', () => {
    const prop = document.getElementById("prop-options");
    const propButton = document.getElementById("prop-button");
    const slider = document.getElementById("colourSlider");
    const bodyButton = document.getElementById("bodyButton");
    const handleButton = document.getElementById("handleButton");

    const club = document.getElementById("clubBody");
    const handle = document.getElementById("clubHandle");
    const clubMov = document.getElementById("BodyMov");
    const handleMov = document.getElementById("HandleMov");

    const svgStill = document.getElementById("svg_still");
    const svgMov = document.getElementById("svg_moving");
    const canvasStill = document.getElementById("canvas_still");
    const canvasMov = document.getElementById('canvas_moving');
    
    expect(propButton).not.toBeNull();
    expect(slider).not.toBeNull();
    expect(bodyButton).not.toBeNull();
    expect(handleButton).not.toBeNull();
    expect(svgMov).not.toBeNull();
    expect(canvasMov).not.toBeNull();
    expect(svgStill).not.toBeNull();
    expect(canvasStill).not.toBeNull();

    prop.value = "club";
    propButton.click();

    // Change the color for the handle - test function for handleButton
    handleButton.click();
    // Use of AI (ChatGPT) to check for the classList. There were no information online about it except for a Mock test
    expect(handleButton.classList.contains("active")).toBe(true);
    expect(bodyButton.classList.contains("active")).toBe(false);
    // Use of AI (ChatGPT) to figure out how to call a function that was set from an input rather than a click
    // test function from slider input which is calling changeColor()
    slider.value = "36";    
    slider.dispatchEvent(new Event("input"));
    expect(handle.getAttribute("fill")).toBe('hsl(36, 100%, 50%)');
    expect(handleMov.getAttribute("fill")).toBe('hsl(36, 100%, 50%)');
    expect(club.getAttribute("fill")).toBe('grey');
    expect(clubMov.getAttribute("fill")).toBe("grey");

    // Change the color for the body - test function for bodyButton
    bodyButton.click();
    expect(bodyButton.classList.contains("active")).toBe(true);
    expect(handleButton.classList.contains("active")).toBe(false);
    // test function from slider input which is calling changeColor()
    slider.value = "187";    
    slider.dispatchEvent(new Event("input"));
    expect(club.getAttribute("fill")).toBe('hsl(187, 100%, 50%)');
    expect(clubMov.getAttribute("fill")).toBe('hsl(187, 100%, 50%)');
    expect(handle.getAttribute("fill")).toBe('hsl(36, 100%, 50%)');
    expect(handleMov.getAttribute("fill")).toBe('hsl(36, 100%, 50%)');

    // Change the color for the handle - test function for handleButton
    handleButton.click();
    expect(handleButton.classList.contains("active")).toBe(true);
    expect(bodyButton.classList.contains("active")).toBe(false);
    // test function from slider input which is calling changeColor()
    slider.value = "329";    
    slider.dispatchEvent(new Event("input"));
    expect(handle.getAttribute("fill")).toBe('hsl(329, 100%, 50%)');
    expect(handleMov.getAttribute("fill")).toBe('hsl(329, 100%, 50%)');
    expect(club.getAttribute("fill")).toBe('hsl(187, 100%, 50%)');
    expect(clubMov.getAttribute("fill")).toBe("hsl(187, 100%, 50%)");
})

test('Change the color of the juggling ball', () => {
    const prop = document.getElementById("prop-options");
    const propButton = document.getElementById("prop-button");
    const slider = document.getElementById("colourSlider");
    const changeColor = document.getElementById("change-color");

    const color = document.getElementById("ball-color");

    const stillBallSvg = document.getElementById("ball_still");
    const canvasBall = document.getElementById("canvas_ball");
    
    expect(propButton).not.toBeNull();
    expect(slider).not.toBeNull();
    expect(changeColor).not.toBeNull();
    expect(stillBallSvg).not.toBeNull();
    expect(canvasBall).not.toBeNull();

    prop.value = "ball";
    propButton.click();
    
    expect(changeColor.style.visibility).toBe('hidden');
    slider.value = "187";    
    slider.dispatchEvent(new Event("input"));
    expect(color.getAttribute("fill")).toBe('hsl(187, 100%, 50%)');
})

test('Change the color of the ring', () => {
    const prop = document.getElementById("prop-options");
    const propButton = document.getElementById("prop-button");
    const slider = document.getElementById("colourSlider");
    const changeColor = document.getElementById("change-color");

    const color = document.getElementById("ring-color");

    const stillRingSvg = document.getElementById("ring_still");
    const canvasRing = document.getElementById("canvas_ring");
    
    expect(propButton).not.toBeNull();
    expect(slider).not.toBeNull();
    expect(changeColor).not.toBeNull();
    expect(stillRingSvg).not.toBeNull();
    expect(canvasRing).not.toBeNull();

    prop.value = "ring";
    propButton.click();
    
    expect(changeColor.style.visibility).toBe('hidden');
    slider.value = "187";    
    slider.dispatchEvent(new Event("input"));
    expect(color.getAttribute("stroke")).toBe('hsl(187, 100%, 50%)');
    expect(color.getAttribute("fill")).toBe('none');
})

test('Change the color of the poi', () => {
    const prop = document.getElementById("prop-options");
    const propButton = document.getElementById("prop-button");
    const slider = document.getElementById("colourSlider");
    const changeColor = document.getElementById("change-color");

    const color = document.getElementById("poi-color");
    const colorMov = document.getElementById("poi-color_mov");

    const stillPoiSvg = document.getElementById("poi_still");
    const svgMovPoi = document.getElementById("poi_moving");
    const canvasPoi = document.getElementById("canvas_poi");
    const canvasPoiMov = document.getElementById("canvas_poi_moving");
    
    expect(propButton).not.toBeNull();
    expect(slider).not.toBeNull();
    expect(changeColor).not.toBeNull();
    expect(stillPoiSvg).not.toBeNull();
    expect(svgMovPoi).not.toBeNull();
    expect(canvasPoi).not.toBeNull();
    expect(canvasPoiMov).not.toBeNull();

    prop.value = "poi";
    propButton.click();
    
    expect(changeColor.style.visibility).toBe('hidden');
    slider.value = "187";    
    slider.dispatchEvent(new Event("input"));
    expect(color.getAttribute("fill")).toBe('hsl(187, 100%, 50%)');
    expect(colorMov.getAttribute("fill")).toBe('hsl(187, 100%, 50%)');
})

test('Change the color for the handle and the ends of the staff (ball and cylinder ends)', () => {
    const prop = document.getElementById("prop-options");
    const propButton = document.getElementById("prop-button");
    const slider = document.getElementById("colourSlider");
    const bodyButton = document.getElementById("bodyButton");
    const bodyButton2 = document.getElementById("bodyButton2");
    const handleButton = document.getElementById("handleButton");

    const stillStaffBallSvg = document.getElementById("staff_still_ball");
    const svgMovStaffBall = document.getElementById("staff_moving_ball");
    const canvasStaffBall = document.getElementById("canvas_staff_ball");
    const canvasStaffBallMov = document.getElementById('canvas_staff_ball_moving');
    const stillStaffCylinderSvg = document.getElementById("staff_still_cylinder");
    const svgMovStaffCylinder = document.getElementById("staff_moving_cylinder");
    const canvasStaffCylinder = document.getElementById("canvas_staff_cylinder");
    const canvasStaffCylinderMov = document.getElementById('canvas_staff_cylinder_moving');
    const staffButton = document.getElementById("staff-button");
    let staffOption = document.getElementById("staff-option");

    const staffEndColor = document.getElementById("dependently");

    const colorTopB = document.getElementById("staff-top_b");
    const colorBottomB = document.getElementById("staff-bottom_b");
    const colorHandleB = document.getElementById("staff-handle_b");
    const colorTopMovB = document.getElementById("staff-top-moving_b");
    const colorBottomMovB = document.getElementById("staff-bottom-moving_b");
    const colorHandleMovB = document.getElementById("staff-handle-moving_b");
    const colorTopC = document.getElementById("staff-top_c");
    const colorBottomC = document.getElementById("staff-bottom_c");
    const colorHandleC = document.getElementById("staff-handle_c");
    const colorTopMovC = document.getElementById("staff-top-moving_c");
    const colorBottomMovC = document.getElementById("staff-bottom-moving_c");
    const colorHandleMovC = document.getElementById("staff-handle-moving_c");
    
    expect(propButton).not.toBeNull();
    expect(slider).not.toBeNull();
    expect(bodyButton).not.toBeNull();
    expect(bodyButton2).not.toBeNull();
    expect(handleButton).not.toBeNull();
    expect(stillStaffBallSvg).not.toBeNull();
    expect(svgMovStaffBall).not.toBeNull();
    expect(canvasStaffBall).not.toBeNull();
    expect(canvasStaffBallMov).not.toBeNull();
    expect(stillStaffCylinderSvg).not.toBeNull();
    expect(svgMovStaffCylinder).not.toBeNull();
    expect(canvasStaffCylinder).not.toBeNull();
    expect(canvasStaffCylinderMov).not.toBeNull();
    expect(staffEndColor).not.toBeNull();
    expect(colorTopB).not.toBeNull();
    expect(colorBottomB).not.toBeNull();
    expect(colorHandleB).not.toBeNull();
    expect(colorTopMovB).not.toBeNull();
    expect(colorBottomMovB).not.toBeNull();
    expect(colorHandleMovB).not.toBeNull();
    expect(colorTopC).not.toBeNull();
    expect(colorBottomC).not.toBeNull();
    expect(colorHandleC).not.toBeNull();
    expect(colorTopMovC).not.toBeNull();
    expect(colorBottomMovC).not.toBeNull();
    expect(colorHandleMovC).not.toBeNull();

    prop.value = "staff";
    propButton.click();

    // Test staff with ball ends
    staffOption.value = "ball";
    staffButton.click();

    expect(staffEndColor.checked).toBe(false);
    // Change the color for the handle - test function for handleButton
    handleButton.click();
    expect(handleButton.classList.contains("active")).toBe(true);
    expect(bodyButton.classList.contains("active")).toBe(false);
    expect(bodyButton2.classList.contains("active")).toBe(false);
    slider.value = "36";    
    slider.dispatchEvent(new Event("input"));
    expect(colorHandleB.getAttribute("fill")).toBe('hsl(36, 100%, 50%)');
    expect(colorHandleMovB.getAttribute("fill")).toBe('hsl(36, 100%, 50%)');
    expect(colorTopB.getAttribute("fill")).toBe('grey');
    expect(colorTopMovB.getAttribute("fill")).toBe('grey');
    expect(colorBottomB.getAttribute("fill")).toBe('grey');
    expect(colorBottomMovB.getAttribute("fill")).toBe("grey");

    // Change the color for the "top" end
    bodyButton.click();
    expect(bodyButton.classList.contains("active")).toBe(true);
    expect(handleButton.classList.contains("active")).toBe(false);
    expect(bodyButton2.classList.contains("active")).toBe(false);
    slider.value = "187";    
    slider.dispatchEvent(new Event("input"));
    expect(colorTopB.getAttribute("fill")).toBe('hsl(187, 100%, 50%)');
    expect(colorTopMovB.getAttribute("fill")).toBe('hsl(187, 100%, 50%)');
    expect(colorHandleB.getAttribute("fill")).toBe('hsl(36, 100%, 50%)');
    expect(colorHandleMovB.getAttribute("fill")).toBe('hsl(36, 100%, 50%)');
    expect(colorBottomB.getAttribute("fill")).toBe('grey');
    expect(colorBottomMovB.getAttribute("fill")).toBe("grey");

    // Change the color for the "bottom" end
    bodyButton2.click();
    expect(bodyButton.classList.contains("active")).toBe(false);
    expect(handleButton.classList.contains("active")).toBe(false);
    expect(bodyButton2.classList.contains("active")).toBe(true);
    slider.value = "328";    
    slider.dispatchEvent(new Event("input"));
    expect(colorTopB.getAttribute("fill")).toBe('hsl(187, 100%, 50%)');
    expect(colorTopMovB.getAttribute("fill")).toBe('hsl(187, 100%, 50%)');
    expect(colorHandleB.getAttribute("fill")).toBe('hsl(36, 100%, 50%)');
    expect(colorHandleMovB.getAttribute("fill")).toBe('hsl(36, 100%, 50%)');
    expect(colorBottomB.getAttribute("fill")).toBe('hsl(328, 100%, 50%)');
    expect(colorBottomMovB.getAttribute("fill")).toBe("hsl(328, 100%, 50%)");

    staffOption.value = "cylinder";
    staffButton.click();
    expect(colorTopC.getAttribute("fill")).toBe('hsl(187, 100%, 50%)');
    expect(colorTopMovC.getAttribute("fill")).toBe('hsl(187, 100%, 50%)');
    expect(colorHandleC.getAttribute("fill")).toBe('hsl(36, 100%, 50%)');
    expect(colorHandleMovC.getAttribute("fill")).toBe('hsl(36, 100%, 50%)');
    expect(colorBottomC.getAttribute("fill")).toBe('hsl(328, 100%, 50%)');
    expect(colorBottomMovC.getAttribute("fill")).toBe("hsl(328, 100%, 50%)");

    staffEndColor.click();
    expect(staffEndColor.checked).toBe(true);
    expect(bodyButton2.style.display).toBe("none");
    
    bodyButton.click();
    expect(bodyButton.classList.contains("active")).toBe(true);
    expect(handleButton.classList.contains("active")).toBe(false);
    expect(bodyButton2.classList.contains("active")).toBe(false);
    slider.value = "110";    
    slider.dispatchEvent(new Event("input"));
    expect(colorTopC.getAttribute("fill")).toBe('hsl(110, 100%, 50%)');
    expect(colorTopMovC.getAttribute("fill")).toBe('hsl(110, 100%, 50%)');
    expect(colorHandleC.getAttribute("fill")).toBe('hsl(36, 100%, 50%)');
    expect(colorHandleMovC.getAttribute("fill")).toBe('hsl(36, 100%, 50%)');
    expect(colorBottomC.getAttribute("fill")).toBe('hsl(110, 100%, 50%)');
    expect(colorBottomMovC.getAttribute("fill")).toBe("hsl(110, 100%, 50%)");
})

test('Change the speed of the moving club', () => {
    // Test for function update()
    const control = document.getElementById("moving-speed");
    const label = document.getElementById("moving-speed-value");
    const club = document.getElementById("clubDivision");

    expect(control).not.toBeNull();
    expect(label).not.toBeNull();
    expect(club).not.toBeNull();

    // Decrease speed of 1.0x to speed of 0.2x
    control.value = "20";    
    control.dispatchEvent(new Event("input"));
    expect(window.jestersSpeed).toBe(0.2);
    expect(label.innerHTML).toBe('0.2×')
    expect(club.style.animationPlayState).toBe('running');
    expect(club.style.animationDuration).toBe('10s');

    // Increase speed of 0.2x to 4.0x - type is range so the slider won't be able to have any value greater than it
    control.value = "400";    
    control.dispatchEvent(new Event("input"));
    expect(window.jestersSpeed).toBe(4);
    expect(label.innerHTML).toBe('4.0×')
    expect(club.style.animationPlayState).toBe('running');
    expect(club.style.animationDuration).toBe('0.5s');

    // Test for speed of 3.9x, the case right before - I wanted to test with the value 399, but from the HTML, the step is by increment of 10
    control.value = "390";    
    control.dispatchEvent(new Event("input"));
    expect(window.jestersSpeed).toBe(3.9);
    expect(label.innerHTML).toBe('3.9×')
    expect(club.style.animationPlayState).toBe('running');
    expect(club.style.animationDuration).toBe('0.5128205128205129s');

    // Test for speed of 0
    control.value = "0";    
    control.dispatchEvent(new Event("input"));
    expect(window.jestersSpeed).toBe(0);
    expect(label.innerHTML).toBe('0.0×')
    expect(club.style.animationPlayState).toBe('paused');

    // Test for speed of 0.1x, the case right before
    control.value = "10";
    control.dispatchEvent(new Event("input"));
    expect(window.jestersSpeed).toBe(0.1);
    expect(label.innerHTML).toBe('0.1×')
    expect(club.style.animationPlayState).toBe('running');
    expect(club.style.animationDuration).toBe('20s');
})

// The input is a slider, I cannot choose a value under 0 and above 100
test('Change the brightness of the moving club', () => {
    const visual = document.getElementById("moving-visual");
    const brightness = document.getElementById("moving-brightness");
    const brightOutput = document.getElementById("moving-brightness-value");

    expect(visual).not.toBeNull();
    expect(brightness).not.toBeNull();
    expect(brightOutput).not.toBeNull();

    // Test brightness of 30%
    brightness.value = "30";    
    brightness.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-brightness")).toBe('0.3');
    expect(brightOutput.innerHTML).toBe("30%");

    // Test brightness of 0%
    brightness.value = "0";    
    brightness.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-brightness")).toBe('0');
    expect(brightOutput.innerHTML).toBe('0%');

    // Test brightness of 0.1%
    brightness.value = "1";    
    brightness.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-brightness")).toBe('0.01');
    expect(brightOutput.innerHTML).toBe('1%');

    // Test brightness of 100%
    brightness.value = "100";    
    brightness.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-brightness")).toBe('1');
    expect(brightOutput.innerHTML).toBe('100%');

    // Test brightness of 99.9%
    brightness.value = "99";    
    brightness.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-brightness")).toBe('0.99');
    expect(brightOutput.innerHTML).toBe('99%');
})

// The input is a slider, I cannot choose a value under 0 and above 100
test('Change the brightness of the static club', () => {
    const visual = document.getElementById("static-visual");
    const brightness = document.getElementById("static-brightness");
    const brightOutput = document.getElementById("static-brightness-value");

    expect(visual).not.toBeNull();
    expect(brightness).not.toBeNull();
    expect(brightOutput).not.toBeNull();

    // Test brightness of 30%
    brightness.value = "30";    
    brightness.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-brightness")).toBe('0.3');
    expect(brightOutput.innerHTML).toBe('30%');

    // Test brightness of 0%
    brightness.value = "0";    
    brightness.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-brightness")).toBe('0');
    expect(brightOutput.innerHTML).toBe('0%');

    // Test brightness of 0.1%
    brightness.value = "1";    
    brightness.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-brightness")).toBe('0.01');
    expect(brightOutput.innerHTML).toBe('1%');

    // Test brightness of 100%
    brightness.value = "100";    
    brightness.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-brightness")).toBe('1');
    expect(brightOutput.innerHTML).toBe('100%');
     
    // Test brightness of 99.9%
    brightness.value = "99";    
    brightness.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-brightness")).toBe('0.99');
    expect(brightOutput.innerHTML).toBe('99%');
})

test('Change the saturation of the moving club', () => {
    const visual = document.getElementById("moving-visual");
    const saturation = document.getElementById("moving-saturation");;
    const satOutput = document.getElementById("moving-saturation-value");

    expect(visual).not.toBeNull();
    expect(saturation).not.toBeNull();
    expect(satOutput).not.toBeNull();

    // Test saturation of 30%
    saturation.value = "30";    
    saturation.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-saturation")).toBe('0.3');
    expect(satOutput.innerHTML).toBe('30%');

    // Test saturation of 0%
    saturation.value = "0";    
    saturation.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-saturation")).toBe('0');
    expect(satOutput.innerHTML).toBe('0%');

    // Test saturation of 0.1%
    saturation.value = "1";    
    saturation.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-saturation")).toBe('0.01');
    expect(satOutput.innerHTML).toBe('1%');

    // Test saturation of 100%
    saturation.value = "100";    
    saturation.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-saturation")).toBe('1');
    expect(satOutput.innerHTML).toBe('100%');

    // Test saturation of 99.9%
    saturation.value = "99";    
    saturation.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-saturation")).toBe('0.99');
    expect(satOutput.innerHTML).toBe('99%');
})

test('Change the saturation of the static club', () => {
    const visual = document.getElementById("static-visual");
    const saturation = document.getElementById("static-saturation");
    const satOutput = document.getElementById("static-saturation-value");

    expect(visual).not.toBeNull();
    expect(saturation).not.toBeNull();
    expect(satOutput).not.toBeNull();

    // Test saturation of 30%
    saturation.value = "30";    
    saturation.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-saturation")).toBe('0.3');
    expect(satOutput.innerHTML).toBe('30%');

    // Test saturation of 0%
    saturation.value = "0";    
    saturation.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-saturation")).toBe('0');
    expect(satOutput.innerHTML).toBe('0%');

    // Test saturation of 0.1%
    saturation.value = "1";    
    saturation.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-saturation")).toBe('0.01');
    expect(satOutput.innerHTML).toBe('1%');

    // Test saturation of 100%
    saturation.value = "100";    
    saturation.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-saturation")).toBe('1');
    expect(satOutput.innerHTML).toBe('100%');

    // Test saturation of 99.9%
    saturation.value = "99";    
    saturation.dispatchEvent(new Event("input"));
    expect(visual.style.getPropertyValue("--visual-saturation")).toBe('0.99');
    expect(satOutput.innerHTML).toBe('99%');
})

test('Testing the Zoom on the moving club', () => {
    const movingZoomOut = document.getElementById("moving-zoom-out");
    const movingZoomIn = document.getElementById("moving-zoom-in");
    const movingZoomValue = document.getElementById("moving-zoom-value");
    const movingClub = document.getElementById("clubDivision");

    expect(movingZoomOut).not.toBeNull();
    expect(movingZoomIn).not.toBeNull();
    expect(movingZoomValue).not.toBeNull();
    expect(movingClub).not.toBeNull();
    // added the DOMContentLoaded otherwise the test fails. Everything in the controls.js file is inside it
    document.addEventListener("DOMContentLoaded", function () {
        // testing zoom out
        movingZoomOut.click();
        expect(movingClub.style.getPropertyValue("--preview-zoom")).toBe('0.75');
        expect(movingZoomValue.innerHTML).toBe('75%');
        expect(movingZoomOut).toBeDisabled();
        expect(movingZoomIn).not.toBeDisabled();

        // can't try to zoom out more because the button is disabled
        // test zoom in
        movingZoomIn.click();
        expect(movingClub.style.getPropertyValue("--preview-zoom")).toBe('1');
        expect(movingZoomValue.innerHTML).toBe('100%');
        expect(movingZoomIn).not.toBeDisabled();
        expect(movingZoomOut).not.toBeDisabled();

        // test zoom in
        movingZoomIn.click();
        expect(movingClub.style.getPropertyValue("--preview-zoom")).toBe('1.25');
        expect(movingZoomValue.innerHTML).toBe('125%');
        expect(movingZoomIn).toBeDisabled();
        expect(movingZoomOut).not.toBeDisabled();
    })

})

test('Testing the Zoom on the static club', () => {
    const staticZoomOut = document.getElementById("static-zoom-out");
    const staticZoomIn = document.getElementById("static-zoom-in");
    const staticZoomValue = document.getElementById("static-zoom-value");
    const staticClub = document.getElementById("static-transform");

    expect(staticZoomOut).not.toBeNull();
    expect(staticZoomIn).not.toBeNull();
    expect(staticZoomValue).not.toBeNull();
    expect(staticClub).not.toBeNull();
    // added the DOMContentLoaded otherwise the test fails. Everything in the controls.js file is inside it
    document.addEventListener("DOMContentLoaded", function () {
        // testing zoom out
        staticZoomOut.click();
        expect(staticClub.style.getPropertyValue("--preview-zoom")).toBe('0.75');
        expect(staticZoomValue.innerHTML).toBe('75%');
        expect(staticZoomOut).toBeDisabled();
        expect(staticZoomIn).not.toBeDisabled();

        // can't try to zoom out more because the button is disabled
        // test zoom in
        staticZoomIn.click();
        expect(staticClub.style.getPropertyValue("--preview-zoom")).toBe('1');
        expect(staticZoomValue.innerHTML).toBe('100%');
        expect(staticZoomIn).not.toBeDisabled();
        expect(staticZoomOut).not.toBeDisabled();

        // test zoom in
        staticZoomIn.click();
        expect(staticClub.style.getPropertyValue("--preview-zoom")).toBe('1.25');
        expect(staticZoomValue.innerHTML).toBe('125%');
        expect(staticZoomIn).toBeDisabled();
        expect(staticZoomOut).not.toBeDisabled();
    })
})

test('Test the orientation of the static club', () => {
    const rotateLeft = document.getElementById("static-rotate-left");
    const rotateRight = document.getElementById("static-rotate-right");
    const resetOrientation = document.getElementById("static-reset-orientation");
    const staticClub = document.getElementById("static-transform");

    expect(rotateLeft).not.toBeNull();
    expect(rotateRight).not.toBeNull();
    expect(resetOrientation).not.toBeNull();
    expect(staticClub).not.toBeNull();

    document.addEventListener("DOMContentLoaded", function () {
        // test left rotation - rotate 90 deg each time
        // 1/4 rotation to the left
        rotateLeft.click();
        expect(staticClub.style.getPropertyValue("--static-angle")).toBe('270');
        // 1/2 rotation
        rotateLeft.click();
        // 3/4 rotation to the left
        rotateLeft.click();
        expect(staticClub.style.getPropertyValue("--static-angle")).toBe('90');
        // full rotation
        rotateLeft.click();
        expect(staticClub.style.getPropertyValue("--static-angle")).toBe('0');

        // test right rotation - rotate 90 deg each time
        // 1/4 rotation to the right
        rotateRight.click();
        expect(staticClub.style.getPropertyValue("--static-angle")).toBe('90');
        // 1/2 rotation
        rotateRight.click();
        // 3/4 rotation to the right
        rotateRight.click();
        expect(staticClub.style.getPropertyValue("--static-angle")).toBe('270');
        // full rotation
        rotateRight.click();
        expect(staticClub.style.getPropertyValue("--static-angle")).toBe('0');

        // test reset orientation
        rotateLeft.click();
        resetOrientation.click();
        expect(staticClub.style.getPropertyValue("--static-angle")).toBe('0');
    })
})

// test resetSlider
test('Reset to default view for juggling club', () => {
    const prop = document.getElementById("prop-options");
    const propButton = document.getElementById("prop-button");
    const colourSlider = document.getElementById("colourSlider");
    const club = document.getElementById("clubBody");
    const handle = document.getElementById("clubHandle");
    const clubMov = document.getElementById("BodyMov");
    const handleMov = document.getElementById("HandleMov");
    const option = document.getElementById("options");
    const img = document.getElementById("img");
    const button = document.getElementById("view-button");
    const svgMoving = document.getElementById("svg_moving");
    const svgStill = document.getElementById("svg_still");
    const canvasMoving = document.getElementById("canvas_moving");
    const canvasStill = document.getElementById("canvas_still");
    const resetButton = document.getElementById("reset-simulator");
    const control = document.getElementById("moving-speed");
    const label = document.getElementById("moving-speed-value");
    const staticClub = document.getElementById("static-transform");
    const staticZoomOut = document.getElementById("static-zoom-out");
    const staticZoomIn = document.getElementById("static-zoom-in");
    const staticZoomValue = document.getElementById("static-zoom-value");
    const movingZoomOut = document.getElementById("static-zoom-out");
    const movingZoomIn = document.getElementById("static-zoom-in");
    const movingZoomValue = document.getElementById("moving-zoom-value");
    const movingClub = document.getElementById("clubDivision");
    const rotateLeft = document.getElementById("static-rotate-left");
    const visualMov = document.getElementById("moving-visual");
    const brightnessMov = document.getElementById("moving-brightness");
    const brightOutputMov = document.getElementById("moving-brightness-value");
    const visualStatic = document.getElementById("static-visual");
    const brightnessStatic = document.getElementById("static-brightness");
    const brightOutputStatic = document.getElementById("static-brightness-value");
    const saturationMov = document.getElementById("moving-saturation");;
    const satOutputMov = document.getElementById("moving-saturation-value");
    const saturationStatic = document.getElementById("static-saturation");
    const satOutputStatic = document.getElementById("static-saturation-value");


    expect(colourSlider).not.toBeNull();
    expect(club).not.toBeNull();
    expect(handle).not.toBeNull();
    expect(clubMov).not.toBeNull();
    expect(handleMov).not.toBeNull();
    expect(option).not.toBeNull();
    expect(img).not.toBeNull();
    expect(button).not.toBeNull();

    expect(svgMoving).not.toBeNull();
    expect(svgStill).not.toBeNull();
    expect(canvasMoving).not.toBeNull();
    expect(canvasStill).not.toBeNull();
    expect(resetButton).not.toBeNull();
    expect(staticClub).not.toBeNull();

    expect(control).not.toBeNull();
    expect(label).not.toBeNull();

    expect(staticZoomIn).not.toBeNull();
    expect(staticZoomOut).not.toBeNull();
    expect(staticZoomValue).not.toBeNull();
    expect(movingZoomIn).not.toBeNull();
    expect(movingZoomOut).not.toBeNull();
    expect(movingZoomValue).not.toBeNull();
    expect(movingClub).not.toBeNull();
    expect(rotateLeft).not.toBeNull();
    
    expect(visualMov).not.toBeNull();
    expect(brightnessMov).not.toBeNull();
    expect(brightOutputMov).not.toBeNull();
    expect(visualStatic).not.toBeNull();
    expect(brightnessStatic).not.toBeNull();
    expect(brightOutputStatic).not.toBeNull();

    expect(saturationMov).not.toBeNull();
    expect(satOutputMov).not.toBeNull();
    expect(saturationStatic).not.toBeNull();
    expect(satOutputStatic).not.toBeNull();

    prop.value = "club";
    propButton.click();

    // change the handle color
    handleButton.click();
    colourSlider.value = "20";    
    colourSlider.dispatchEvent(new Event("input"));

    // change the body color
    bodyButton.click();
    colourSlider.value = "145";    
    colourSlider.dispatchEvent(new Event("input"));

    // Increase the speed of the moving club
    control.value = "250";    
    control.dispatchEvent(new Event("input"));

    // lower the brightness and saturation of the moving club
    brightnessMov.value = "10";    
    brightnessMov.dispatchEvent(new Event("input"));
    saturationMov.value = "0";    
    saturationMov.dispatchEvent(new Event("input"));

    // lower the brightness and saturation of the moving club
    brightnessStatic.value = "50";    
    brightnessStatic.dispatchEvent(new Event("input"));
    saturationStatic.value = "30";    
    saturationStatic.dispatchEvent(new Event("input"));

    // Zoom in on the moving club
    movingZoomIn.click();

    // Zoom out on the static club
    staticZoomOut.click();

    // rotate club to the left
    rotateLeft.click();

    document.addEventListener("DOMContentLoaded", function () {
        resetButton.click();
        // didnt't test the slider values default, just the club's value
        // reset the color of the handle and body
        expect(handle.getAttribute("fill")).toBe('white');
        expect(handleMov.getAttribute("fill")).toBe('white');
        expect(club.getAttribute("fill")).toBe('grey');
        expect(clubMov.getAttribute("fill")).toBe("grey");
        expect(canvasStill.style.display).toBe('none');
        expect(canvasMoving.style.display).toBe('none');
        expect(svgStill.style.display).toBe('block');
        expect(svgMoving.style.display).toBe('block');

        // reset speed
        expect(window.jestersSpeed).toBe(1);
        expect(label.innerHTML).toBe('1.0×')
        expect(clubMov.style.animationPlayState).toBe('running');
        expect(clubMov.style.animationDuration).toBe('1s');

        // reset brightness and saturation for the moving club
        expect(visualMov.style.getPropertyValue("--visual-brightness")).toBe('1.0');
        expect(brightOutputMov.innerHTML).toBe("100%");
        expect(visualMov.style.getPropertyValue("--visual-saturation")).toBe('1.0');
        expect(satOutputMov.innerHTML).toBe("100%");

        // reset brightness and saturation for the static club
        expect(visualStatic.style.getPropertyValue("--visual-brightness")).toBe('1.0');
        expect(brightOutputStatic.innerHTML).toBe("100%");
        expect(visualStatic.style.getPropertyValue("--visual-saturation")).toBe('1.0');
        expect(satOutputStatic.innerHTML).toBe("100%");

        // reset zoom on the moving club
        expect(movingClub.style.getPropertyValue("--preview-zoom")).toBe('1');
        expect(movingZoomValue.innerHTML).toBe('100%');
        expect(movingZoomIn).not.toBeDisabled();
        expect(movingZoomOut).not.toBeDisabled();

        // reset zoom on the static club
        expect(staticClub.style.getPropertyValue("--preview-zoom")).toBe('1');
        expect(staticZoomValue.innerHTML).toBe('100%');
        expect(staticZoomIn).not.toBeDisabled();
        expect(staticZoomOut).not.toBeDisabled();

        // reset the orientation
        expect(staticClub.style.getPropertyValue("--static-angle")).toBe('0');



        // Change the color to a mode and reset
        option.value = 'p1_8_air';
        button.click();  
        expect(img.src).toContain('img/p1_8_air.png');

        resetButton.click();
        // reset the color of the handle and body
        expect(handle.getAttribute("fill")).toBe('white');
        expect(handleMov.getAttribute("fill")).toBe('white');
        expect(club.getAttribute("fill")).toBe('grey');
        expect(clubMov.getAttribute("fill")).toBe("grey");

        // reset speed
        expect(window.jestersSpeed).toBe(1);
        expect(label.innerHTML).toBe('1.0×')
        expect(clubMov.style.animationPlayState).toBe('running');
        expect(clubMov.style.animationDuration).toBe('1s');

        // reset brightness and saturation for the moving club
        expect(visualMov.style.getPropertyValue("--visual-brightness")).toBe('1.0');
        expect(brightOutputMov.innerHTML).toBe("100%");
        expect(visualMov.style.getPropertyValue("--visual-saturation")).toBe('1.0');
        expect(satOutputMov.innerHTML).toBe("100%");

        // reset brightness and saturation for the static club
        expect(visualStatic.style.getPropertyValue("--visual-brightness")).toBe('1.0');
        expect(brightOutputStatic.innerHTML).toBe("100%");
        expect(visualStatic.style.getPropertyValue("--visual-saturation")).toBe('1.0');
        expect(satOutputStatic.innerHTML).toBe("100%");

        // reset zoom on the moving club
        expect(movingClub.style.getPropertyValue("--preview-zoom")).toBe('1');
        expect(movingZoomValue.innerHTML).toBe('100%');
        expect(movingZoomIn).not.toBeDisabled();
        expect(movingZoomOut).not.toBeDisabled();

        // reset zoom on the static club
        expect(staticClub.style.getPropertyValue("--preview-zoom")).toBe('1');
        expect(staticZoomValue.innerHTML).toBe('100%');
        expect(staticZoomIn).not.toBeDisabled();
        expect(staticZoomOut).not.toBeDisabled();

        // reset the orientation
        expect(staticClub.style.getPropertyValue("--static-angle")).toBe('0');
    })
})


// test resetSlider
test('Reset to default view for juggling ball', () => {
    const prop = document.getElementById("prop-options");
    const propButton = document.getElementById("prop-button");
    const colourSlider = document.getElementById("colourSlider");
    const ball = document.getElementById("clubBody");
    const option = document.getElementById("options");
    const img = document.getElementById("img");
    const button = document.getElementById("view-button");
    const canvasBall = document.getElementById("canvas_ball");
    const stillBallSvg = document.getElementById("ball_still");
    const resetButton = document.getElementById("reset-simulator");
    const staticClub = document.getElementById("static-transform");
    const staticZoomOut = document.getElementById("static-zoom-out");
    const staticZoomIn = document.getElementById("static-zoom-in");
    const staticZoomValue = document.getElementById("static-zoom-value");
    const rotateLeft = document.getElementById("static-rotate-left");;
    const visualStatic = document.getElementById("static-visual");
    const brightnessStatic = document.getElementById("static-brightness");
    const brightOutputStatic = document.getElementById("static-brightness-value");
    const saturationStatic = document.getElementById("static-saturation");
    const satOutputStatic = document.getElementById("static-saturation-value");


    expect(colourSlider).not.toBeNull();
    expect(canvasBall).not.toBeNull();
    expect(stillBallSvg).not.toBeNull();
    expect(option).not.toBeNull();
    expect(img).not.toBeNull();
    expect(button).not.toBeNull();

    expect(resetButton).not.toBeNull();
    expect(staticClub).not.toBeNull();

    expect(staticZoomIn).not.toBeNull();
    expect(staticZoomOut).not.toBeNull();
    expect(staticZoomValue).not.toBeNull();
    expect(rotateLeft).not.toBeNull();
    
    expect(saturationStatic).not.toBeNull();
    expect(satOutputStatic).not.toBeNull();
    expect(visualStatic).not.toBeNull();
    expect(brightnessStatic).not.toBeNull();
    expect(brightOutputStatic).not.toBeNull();

    prop.value = "ball";
    propButton.click();

    colourSlider.value = "145";    
    colourSlider.dispatchEvent(new Event("input"));

    // lower the brightness and saturation of the juggling ball
    brightnessStatic.value = "50";    
    brightnessStatic.dispatchEvent(new Event("input"));
    brightnessStatic.value = "50";    
    brightnessStatic.dispatchEvent(new Event("input"));

    // Zoom out on the static club
    staticZoomOut.click();

    // rotate club to the left
    rotateLeft.click();

    document.addEventListener("DOMContentLoaded", function () {
        resetButton.click();
        expect(ball.getAttribute("fill")).toBe('grey');
        expect(canvasBall.style.display).toBe('none');
        expect(stillBallSvg.style.display).toBe('block');

        // reset brightness and saturation
        expect(visualStatic.style.getPropertyValue("--visual-brightness")).toBe('1.0');
        expect(brightOutputStatic.innerHTML).toBe("100%");
        expect(visualStatic.style.getPropertyValue("--visual-saturation")).toBe('1.0');
        expect(satOutputStatic.innerHTML).toBe("100%");

        // reset zoom 
        expect(staticClub.style.getPropertyValue("--preview-zoom")).toBe('1');
        expect(staticZoomValue.innerHTML).toBe('100%');
        expect(staticZoomIn).not.toBeDisabled();
        expect(staticZoomOut).not.toBeDisabled();

        // reset the orientation
        expect(staticClub.style.getPropertyValue("--static-angle")).toBe('0');

        // Change the color to a mode and reset
        option.value = 'p1_8_air';
        button.click();  
        expect(img.src).toContain('img/p1_8_air.png');

        resetButton.click();
        // reset the color of the ball
        expect(ball.getAttribute("fill")).toBe('grey');
        
        // reset brightness and saturation for the ball
        expect(visualStatic.style.getPropertyValue("--visual-brightness")).toBe('1.0');
        expect(brightOutputStatic.innerHTML).toBe("100%");
        expect(visualStatic.style.getPropertyValue("--visual-saturation")).toBe('1.0');
        expect(satOutputStatic.innerHTML).toBe("100%");

        // reset zoom on the static club
        expect(staticClub.style.getPropertyValue("--preview-zoom")).toBe('1');
        expect(staticZoomValue.innerHTML).toBe('100%');
        expect(staticZoomIn).not.toBeDisabled();
        expect(staticZoomOut).not.toBeDisabled();

        // reset the orientation
        expect(staticClub.style.getPropertyValue("--static-angle")).toBe('0');
    })
})

// test resetSlider
test('Reset to default view for ring', () => {
    const prop = document.getElementById("prop-options");
    const propButton = document.getElementById("prop-button");
    const colourSlider = document.getElementById("colourSlider");
    const ring = document.getElementById("clubBody");
    const option = document.getElementById("options");
    const img = document.getElementById("img");
    const button = document.getElementById("view-button");
    const canvasRing = document.getElementById("canvas_ball");
    const stillRingSvg = document.getElementById("ball_still");
    const resetButton = document.getElementById("reset-simulator");
    const staticClub = document.getElementById("static-transform");
    const staticZoomOut = document.getElementById("static-zoom-out");
    const staticZoomIn = document.getElementById("static-zoom-in");
    const staticZoomValue = document.getElementById("static-zoom-value");
    const rotateLeft = document.getElementById("static-rotate-left");;
    const visualStatic = document.getElementById("static-visual");
    const brightnessStatic = document.getElementById("static-brightness");
    const brightOutputStatic = document.getElementById("static-brightness-value");
    const saturationStatic = document.getElementById("static-saturation");
    const satOutputStatic = document.getElementById("static-saturation-value");


    expect(colourSlider).not.toBeNull();
    expect(canvasRing).not.toBeNull();
    expect(stillRingSvg).not.toBeNull();
    expect(option).not.toBeNull();
    expect(img).not.toBeNull();
    expect(button).not.toBeNull();

    expect(resetButton).not.toBeNull();
    expect(staticClub).not.toBeNull();

    expect(staticZoomIn).not.toBeNull();
    expect(staticZoomOut).not.toBeNull();
    expect(staticZoomValue).not.toBeNull();
    expect(rotateLeft).not.toBeNull();
    
    expect(saturationStatic).not.toBeNull();
    expect(satOutputStatic).not.toBeNull();
    expect(visualStatic).not.toBeNull();
    expect(brightnessStatic).not.toBeNull();
    expect(brightOutputStatic).not.toBeNull();

    prop.value = "ring";
    propButton.click();

    colourSlider.value = "145";    
    colourSlider.dispatchEvent(new Event("input"));

    // lower the brightness and saturation of the juggling ball
    brightnessStatic.value = "50";    
    brightnessStatic.dispatchEvent(new Event("input"));
    brightnessStatic.value = "50";    
    brightnessStatic.dispatchEvent(new Event("input"));

    // Zoom out on the static club
    staticZoomOut.click();

    // rotate club to the left
    rotateLeft.click();

    document.addEventListener("DOMContentLoaded", function () {
        resetButton.click();
        expect(ring).toBe('grey');
        expect(canvasRing.style.display).toBe('none');
        expect(stillRingSvg.style.display).toBe('block');

        // reset brightness and saturation
        expect(visualStatic.style.getPropertyValue("--visual-brightness")).toBe('1.0');
        expect(brightOutputStatic.innerHTML).toBe("100%");
        expect(visualStatic.style.getPropertyValue("--visual-saturation")).toBe('1.0');
        expect(satOutputStatic.innerHTML).toBe("100%");

        // reset zoom 
        expect(staticClub.style.getPropertyValue("--preview-zoom")).toBe('1');
        expect(staticZoomValue.innerHTML).toBe('100%');
        expect(staticZoomIn).not.toBeDisabled();
        expect(staticZoomOut).not.toBeDisabled();

        // reset the orientation
        expect(staticClub.style.getPropertyValue("--static-angle")).toBe('0');

        // Change the color to a mode and reset
        option.value = 'p1_8_air';
        button.click();  
        expect(img.src).toContain('img/p1_8_air.png');

        resetButton.click();
        // reset the color of the ball
        expect(ring.getAttribute("fill")).toBe('grey');
        
        // reset brightness and saturation for the ball
        expect(visualStatic.style.getPropertyValue("--visual-brightness")).toBe('1.0');
        expect(brightOutputStatic.innerHTML).toBe("100%");
        expect(visualStatic.style.getPropertyValue("--visual-saturation")).toBe('1.0');
        expect(satOutputStatic.innerHTML).toBe("100%");

        // reset zoom on the static club
        expect(staticClub.style.getPropertyValue("--preview-zoom")).toBe('1');
        expect(staticZoomValue.innerHTML).toBe('100%');
        expect(staticZoomIn).not.toBeDisabled();
        expect(staticZoomOut).not.toBeDisabled();

        // reset the orientation
        expect(staticClub.style.getPropertyValue("--static-angle")).toBe('0');
    })
})

// test resetSlider
test('Reset to default view for the poi', () => {
    const prop = document.getElementById("prop-options");
    const propButton = document.getElementById("prop-button");
    const colourSlider = document.getElementById("colourSlider");
    const poi = document.getElementById("clubBody");
    const poiMov = document.getElementById("BodyMov");
    const stillPoiSvg = document.getElementById("poi_still");
    const svgMovPoi = document.getElementById("poi_moving");
    const option = document.getElementById("options");
    const img = document.getElementById("img");
    const button = document.getElementById("view-button");
    const canvasPoiMov = document.getElementById("canvas_poi_moving");
    const canvasPoi = document.getElementById("canvas_poi");
    const resetButton = document.getElementById("reset-simulator");
    const control = document.getElementById("moving-speed");
    const label = document.getElementById("moving-speed-value");
    const staticClub = document.getElementById("static-transform");
    const staticZoomOut = document.getElementById("static-zoom-out");
    const staticZoomIn = document.getElementById("static-zoom-in");
    const staticZoomValue = document.getElementById("static-zoom-value");
    const movingZoomOut = document.getElementById("static-zoom-out");
    const movingZoomIn = document.getElementById("static-zoom-in");
    const movingZoomValue = document.getElementById("moving-zoom-value");
    const movingClub = document.getElementById("clubDivision");
    const rotateLeft = document.getElementById("static-rotate-left");
    const visualMov = document.getElementById("moving-visual");
    const brightnessMov = document.getElementById("moving-brightness");
    const brightOutputMov = document.getElementById("moving-brightness-value");
    const visualStatic = document.getElementById("static-visual");
    const brightnessStatic = document.getElementById("static-brightness");
    const brightOutputStatic = document.getElementById("static-brightness-value");
    const saturationMov = document.getElementById("moving-saturation");;
    const satOutputMov = document.getElementById("moving-saturation-value");
    const saturationStatic = document.getElementById("static-saturation");
    const satOutputStatic = document.getElementById("static-saturation-value");

    expect(poi).not.toBeNull();
    expect(poiMov).not.toBeNull();
    expect(colourSlider).not.toBeNull();
    expect(stillPoiSvg).not.toBeNull();
    expect(svgMovPoi).not.toBeNull();
    expect(option).not.toBeNull();
    expect(img).not.toBeNull();
    expect(button).not.toBeNull();

    expect(canvasPoi).not.toBeNull();
    expect(canvasPoiMov).not.toBeNull();
    expect(resetButton).not.toBeNull();
    expect(staticClub).not.toBeNull();

    expect(control).not.toBeNull();
    expect(label).not.toBeNull();

    expect(staticZoomIn).not.toBeNull();
    expect(staticZoomOut).not.toBeNull();
    expect(staticZoomValue).not.toBeNull();
    expect(movingZoomIn).not.toBeNull();
    expect(movingZoomOut).not.toBeNull();
    expect(movingZoomValue).not.toBeNull();
    expect(movingClub).not.toBeNull();
    expect(rotateLeft).not.toBeNull();
    
    expect(visualMov).not.toBeNull();
    expect(brightnessMov).not.toBeNull();
    expect(brightOutputMov).not.toBeNull();
    expect(visualStatic).not.toBeNull();
    expect(brightnessStatic).not.toBeNull();
    expect(brightOutputStatic).not.toBeNull();

    expect(saturationMov).not.toBeNull();
    expect(satOutputMov).not.toBeNull();
    expect(saturationStatic).not.toBeNull();
    expect(satOutputStatic).not.toBeNull();

    prop.value = "poi";
    propButton.click();

    // change the body color
    bodyButton.click();
    colourSlider.value = "145";    
    colourSlider.dispatchEvent(new Event("input"));

    // Increase the speed of the moving club
    control.value = "250";    
    control.dispatchEvent(new Event("input"));

    // lower the brightness and saturation of the moving club
    brightnessMov.value = "10";    
    brightnessMov.dispatchEvent(new Event("input"));
    saturationMov.value = "0";    
    saturationMov.dispatchEvent(new Event("input"));

    // lower the brightness and saturation of the moving club
    brightnessStatic.value = "50";    
    brightnessStatic.dispatchEvent(new Event("input"));
    saturationStatic.value = "30";    
    saturationStatic.dispatchEvent(new Event("input"));

    // Zoom in on the moving club
    movingZoomIn.click();

    // Zoom out on the static club
    staticZoomOut.click();

    // rotate club to the left
    rotateLeft.click();

    document.addEventListener("DOMContentLoaded", function () {
        resetButton.click();
        // didnt't test the slider values default, just the club's value
        // reset the color of the handle and body
        expect(poi.getAttribute("fill")).toBe('grey');
        expect(poiMov.getAttribute("fill")).toBe("grey");
        expect(canvasPoi.style.display).toBe('none');
        expect(canvasPoiMov.style.display).toBe('none');
        expect(svgMovPoi.style.display).toBe('block');
        expect(stillPoiSvg.style.display).toBe('block');

        // reset speed
        expect(window.jestersSpeed).toBe(1);
        expect(label.innerHTML).toBe('1.0×')
        expect(svgMovPoi.style.animationPlayState).toBe('running');
        expect(svgMovPoi.style.animationDuration).toBe('1s');

        // reset brightness and saturation for the moving club
        expect(visualMov.style.getPropertyValue("--visual-brightness")).toBe('1.0');
        expect(brightOutputMov.innerHTML).toBe("100%");
        expect(visualMov.style.getPropertyValue("--visual-saturation")).toBe('1.0');
        expect(satOutputMov.innerHTML).toBe("100%");

        // reset brightness and saturation for the static club
        expect(visualStatic.style.getPropertyValue("--visual-brightness")).toBe('1.0');
        expect(brightOutputStatic.innerHTML).toBe("100%");
        expect(visualStatic.style.getPropertyValue("--visual-saturation")).toBe('1.0');
        expect(satOutputStatic.innerHTML).toBe("100%");

        // reset zoom on the moving club
        expect(movingClub.style.getPropertyValue("--preview-zoom")).toBe('1');
        expect(movingZoomValue.innerHTML).toBe('100%');
        expect(movingZoomIn).not.toBeDisabled();
        expect(movingZoomOut).not.toBeDisabled();

        // reset zoom on the static club
        expect(staticClub.style.getPropertyValue("--preview-zoom")).toBe('1');
        expect(staticZoomValue.innerHTML).toBe('100%');
        expect(staticZoomIn).not.toBeDisabled();
        expect(staticZoomOut).not.toBeDisabled();

        // reset the orientation
        expect(staticClub.style.getPropertyValue("--static-angle")).toBe('0');

        // Change the color to a mode and reset
        option.value = 'p1_8_air';
        button.click();  
        expect(img.src).toContain('img/p1_8_air.png');

        resetButton.click();
        // reset the color of the handle and body
        expect(stillPoiSvg.getAttribute("fill")).toBe('grey');
        expect(svgMovPoi.getAttribute("fill")).toBe("grey");

        // reset speed
        expect(window.jestersSpeed).toBe(1);
        expect(label.innerHTML).toBe('1.0×')
        expect(svgMovPoi.style.animationPlayState).toBe('running');
        expect(svgMovPoi.style.animationDuration).toBe('1s');

        // reset brightness and saturation for the moving club
        expect(visualMov.style.getPropertyValue("--visual-brightness")).toBe('1.0');
        expect(brightOutputMov.innerHTML).toBe("100%");
        expect(visualMov.style.getPropertyValue("--visual-saturation")).toBe('1.0');
        expect(satOutputMov.innerHTML).toBe("100%");

        // reset brightness and saturation for the static club
        expect(visualStatic.style.getPropertyValue("--visual-brightness")).toBe('1.0');
        expect(brightOutputStatic.innerHTML).toBe("100%");
        expect(visualStatic.style.getPropertyValue("--visual-saturation")).toBe('1.0');
        expect(satOutputStatic.innerHTML).toBe("100%");

        // reset zoom on the moving club
        expect(movingClub.style.getPropertyValue("--preview-zoom")).toBe('1');
        expect(movingZoomValue.innerHTML).toBe('100%');
        expect(movingZoomIn).not.toBeDisabled();
        expect(movingZoomOut).not.toBeDisabled();

        // reset zoom on the static club
        expect(staticClub.style.getPropertyValue("--preview-zoom")).toBe('1');
        expect(staticZoomValue.innerHTML).toBe('100%');
        expect(staticZoomIn).not.toBeDisabled();
        expect(staticZoomOut).not.toBeDisabled();

        // reset the orientation
        expect(staticClub.style.getPropertyValue("--static-angle")).toBe('0');
    })
})

// test resetSlider
test('Reset to default view for staff', () => {
    const prop = document.getElementById("prop-options");
    const propButton = document.getElementById("prop-button");
    const colourSlider = document.getElementById("colourSlider");

    const colorTopB = document.getElementById("staff-top_b");
    const colorBottomB = document.getElementById("staff-bottom_b");
    const colorHandleB = document.getElementById("staff-handle_b");
    const colorTopMovB = document.getElementById("staff-top-moving_b");
    const colorBottomMovB = document.getElementById("staff-bottom-moving_b");
    const colorHandleMovB = document.getElementById("staff-handle-moving_b");
    const colorTopC = document.getElementById("staff-top_c");
    const colorBottomC = document.getElementById("staff-bottom_c");
    const colorHandleC = document.getElementById("staff-handle_c");
    const colorTopMovC = document.getElementById("staff-top-moving_c");
    const colorBottomMovC = document.getElementById("staff-bottom-moving_c");
    const colorHandleMovC = document.getElementById("staff-handle-moving_c");

    const option = document.getElementById("options");
    const img = document.getElementById("img");
    const button = document.getElementById("view-button");

    const stillStaffBallSvg = document.getElementById("staff_still_ball");
    const svgMovStaffBall = document.getElementById("staff_moving_ball");
    const canvasStaffBall = document.getElementById("canvas_staff_ball");
    const canvasStaffBallMov = document.getElementById('canvas_staff_ball_moving');
    const stillStaffCylinderSvg = document.getElementById("staff_still_cylinder");
    const svgMovStaffCylinder = document.getElementById("staff_moving_cylinder");
    const canvasStaffCylinder = document.getElementById("canvas_staff_cylinder");
    const canvasStaffCylinderMov = document.getElementById('canvas_staff_cylinder_moving');
    const staffButton = document.getElementById("staff-button");
    let staffOption = document.getElementById("staff-option");

    const staffEndColor = document.getElementById("dependently");


    const resetButton = document.getElementById("reset-simulator");
    const control = document.getElementById("moving-speed");
    const label = document.getElementById("moving-speed-value");
    const staticClub = document.getElementById("static-transform");
    const staticZoomOut = document.getElementById("static-zoom-out");
    const staticZoomIn = document.getElementById("static-zoom-in");
    const staticZoomValue = document.getElementById("static-zoom-value");
    const movingZoomOut = document.getElementById("static-zoom-out");
    const movingZoomIn = document.getElementById("static-zoom-in");
    const movingZoomValue = document.getElementById("moving-zoom-value");
    const movingClub = document.getElementById("clubDivision");
    const rotateLeft = document.getElementById("static-rotate-left");
    const visualMov = document.getElementById("moving-visual");
    const brightnessMov = document.getElementById("moving-brightness");
    const brightOutputMov = document.getElementById("moving-brightness-value");
    const visualStatic = document.getElementById("static-visual");
    const brightnessStatic = document.getElementById("static-brightness");
    const brightOutputStatic = document.getElementById("static-brightness-value");
    const saturationMov = document.getElementById("moving-saturation");;
    const satOutputMov = document.getElementById("moving-saturation-value");
    const saturationStatic = document.getElementById("static-saturation");
    const satOutputStatic = document.getElementById("static-saturation-value");


    expect(colourSlider).not.toBeNull();
    expect(colorTopB).not.toBeNull();
    expect(colorBottomB).not.toBeNull();
    expect(colorHandleB).not.toBeNull();
    expect(colorTopMovB).not.toBeNull();
    expect(colorBottomMovB).not.toBeNull();
    expect(colorHandleMovB).not.toBeNull();
    expect(colorTopC).not.toBeNull();
    expect(colorBottomC).not.toBeNull();
    expect(colorHandleC).not.toBeNull();
    expect(colorTopMovC).not.toBeNull();
    expect(colorBottomMovC).not.toBeNull();
    expect(colorHandleMovC).not.toBeNull();

    expect(option).not.toBeNull();
    expect(img).not.toBeNull();
    expect(button).not.toBeNull();

    expect(stillStaffBallSvg).not.toBeNull();
    expect(svgMovStaffBall).not.toBeNull();
    expect(canvasStaffBall).not.toBeNull();
    expect(canvasStaffBallMov).not.toBeNull();
    expect(stillStaffCylinderSvg).not.toBeNull();
    expect(svgMovStaffCylinder).not.toBeNull();
    expect(canvasStaffCylinder).not.toBeNull();
    expect(canvasStaffCylinderMov).not.toBeNull();
    expect(staffEndColor).not.toBeNull();
    expect(resetButton).not.toBeNull();
    expect(staticClub).not.toBeNull();

    expect(control).not.toBeNull();
    expect(label).not.toBeNull();

    expect(staticZoomIn).not.toBeNull();
    expect(staticZoomOut).not.toBeNull();
    expect(staticZoomValue).not.toBeNull();
    expect(movingZoomIn).not.toBeNull();
    expect(movingZoomOut).not.toBeNull();
    expect(movingZoomValue).not.toBeNull();
    expect(movingClub).not.toBeNull();
    expect(rotateLeft).not.toBeNull();
    
    expect(visualMov).not.toBeNull();
    expect(brightnessMov).not.toBeNull();
    expect(brightOutputMov).not.toBeNull();
    expect(visualStatic).not.toBeNull();
    expect(brightnessStatic).not.toBeNull();
    expect(brightOutputStatic).not.toBeNull();

    expect(saturationMov).not.toBeNull();
    expect(satOutputMov).not.toBeNull();
    expect(saturationStatic).not.toBeNull();
    expect(satOutputStatic).not.toBeNull();

    prop.value = "staff";
    propButton.click();
    // Test staff with ball ends
    staffOption.value = "ball";
    staffButton.click();

    // change the handle color
    handleButton.click();
    colourSlider.value = "20";    
    colourSlider.dispatchEvent(new Event("input"));

    // change the top end
    bodyButton.click();
    colourSlider.value = "145";    
    colourSlider.dispatchEvent(new Event("input"));

    // change the bottom end
    bodyButton2.click();
    colourSlider.value = "145";    
    colourSlider.dispatchEvent(new Event("input"));

    // Increase the speed of the moving club
    control.value = "250";    
    control.dispatchEvent(new Event("input"));

    // lower the brightness and saturation of the moving club
    brightnessMov.value = "10";    
    brightnessMov.dispatchEvent(new Event("input"));
    saturationMov.value = "0";    
    saturationMov.dispatchEvent(new Event("input"));

    // lower the brightness and saturation of the moving club
    brightnessStatic.value = "50";    
    brightnessStatic.dispatchEvent(new Event("input"));
    saturationStatic.value = "30";    
    saturationStatic.dispatchEvent(new Event("input"));

    // Zoom in on the moving club
    movingZoomIn.click();

    // Zoom out on the static club
    staticZoomOut.click();

    // rotate club to the left
    rotateLeft.click();

    document.addEventListener("DOMContentLoaded", function () {
        resetButton.click();
        // didnt't test the slider values default, just the club's value
        // reset the color of the handle and body
        expect(colorHandleB.getAttribute("fill")).toBe('white');
        expect(colorHandleMovB.getAttribute("fill")).toBe('white');
        expect(colorTopB.getAttribute("fill")).toBe('grey');
        expect(colorTopMovB.getAttribute("fill")).toBe("grey");
        expect(colorBottomB.getAttribute("fill")).toBe('grey');
        expect(colorBottomMovB.getAttribute("fill")).toBe("grey");
        expect(canvasStaffBall.style.display).toBe('none');
        expect(canvasStaffBallMov.style.display).toBe('none');
        expect(stillStaffBallSvg.style.display).toBe('block');
        expect(svgMovStaffBall.style.display).toBe('block');

        // reset speed
        expect(window.jestersSpeed).toBe(1);
        expect(label.innerHTML).toBe('1.0×')
        expect(svgMovStaffBall.style.animationPlayState).toBe('running');
        expect(svgMovStaffBall.style.animationDuration).toBe('1s');

        // reset brightness and saturation for the moving club
        expect(visualMov.style.getPropertyValue("--visual-brightness")).toBe('1.0');
        expect(brightOutputMov.innerHTML).toBe("100%");
        expect(visualMov.style.getPropertyValue("--visual-saturation")).toBe('1.0');
        expect(satOutputMov.innerHTML).toBe("100%");

        // reset brightness and saturation for the static club
        expect(visualStatic.style.getPropertyValue("--visual-brightness")).toBe('1.0');
        expect(brightOutputStatic.innerHTML).toBe("100%");
        expect(visualStatic.style.getPropertyValue("--visual-saturation")).toBe('1.0');
        expect(satOutputStatic.innerHTML).toBe("100%");

        // reset zoom on the moving club
        expect(movingClub.style.getPropertyValue("--preview-zoom")).toBe('1');
        expect(movingZoomValue.innerHTML).toBe('100%');
        expect(movingZoomIn).not.toBeDisabled();
        expect(movingZoomOut).not.toBeDisabled();

        // reset zoom on the static club
        expect(staticClub.style.getPropertyValue("--preview-zoom")).toBe('1');
        expect(staticZoomValue.innerHTML).toBe('100%');
        expect(staticZoomIn).not.toBeDisabled();
        expect(staticZoomOut).not.toBeDisabled();

        // reset the orientation
        expect(staticClub.style.getPropertyValue("--static-angle")).toBe('0');

        // Test staff with cylinder ends
        staffOption.value = "cylinder";
        staffButton.click();

        // Change the color to a mode and reset
        option.value = 'p1_8_air';
        button.click();  
        expect(img.src).toContain('img/p1_8_air.png');

        resetButton.click();
        // reset the color of the handle and body
        expect(colorHandleC.getAttribute("fill")).toBe('white');
        expect(colorHandleMovC.getAttribute("fill")).toBe('white');
        expect(colorTopC.getAttribute("fill")).toBe('grey');
        expect(colorTopMovC.getAttribute("fill")).toBe("grey");
        expect(colorBottomC.getAttribute("fill")).toBe('grey');
        expect(colorBottomMovC.getAttribute("fill")).toBe("grey");
        expect(canvasStaffCylinder.style.display).toBe('none');
        expect(canvasStaffCylinderMov.style.display).toBe('none');
        expect(stillStaffCylinderSvg.style.display).toBe('block');
        expect(svgMovStaffCylinder.style.display).toBe('block');

        // reset speed
        expect(window.jestersSpeed).toBe(1);
        expect(label.innerHTML).toBe('1.0×')
        expect(svgMovStaffCylinder.style.animationPlayState).toBe('running');
        expect(svgMovStaffCylinder.style.animationDuration).toBe('1s');

        // reset brightness and saturation for the moving club
        expect(visualMov.style.getPropertyValue("--visual-brightness")).toBe('1.0');
        expect(brightOutputMov.innerHTML).toBe("100%");
        expect(visualMov.style.getPropertyValue("--visual-saturation")).toBe('1.0');
        expect(satOutputMov.innerHTML).toBe("100%");

        // reset brightness and saturation for the static club
        expect(visualStatic.style.getPropertyValue("--visual-brightness")).toBe('1.0');
        expect(brightOutputStatic.innerHTML).toBe("100%");
        expect(visualStatic.style.getPropertyValue("--visual-saturation")).toBe('1.0');
        expect(satOutputStatic.innerHTML).toBe("100%");

        // reset zoom on the moving club
        expect(movingClub.style.getPropertyValue("--preview-zoom")).toBe('1');
        expect(movingZoomValue.innerHTML).toBe('100%');
        expect(movingZoomIn).not.toBeDisabled();
        expect(movingZoomOut).not.toBeDisabled();

        // reset zoom on the static club
        expect(staticClub.style.getPropertyValue("--preview-zoom")).toBe('1');
        expect(staticZoomValue.innerHTML).toBe('100%');
        expect(staticZoomIn).not.toBeDisabled();
        expect(staticZoomOut).not.toBeDisabled();

        // reset the orientation
        expect(staticClub.style.getPropertyValue("--static-angle")).toBe('0');
    })
})
