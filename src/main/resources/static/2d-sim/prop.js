// To share use a function and variable defined in the script in another script: https://www.w3schools.com/js/js_modules_export.asp

import { svgStill, svgMov, handleButton, bodyButton, bodyButton2, svgMovPoi, svgMovStaffBall, svgMovStaffCylinder } from './script.js';
import { canvasBall, canvasMov, canvasPoi, canvasRing, canvasStill, staffButton, staffOption } from './moving.js';

const changeColor = document.getElementById("change-color");
const clubPart = document.getElementById("club-part");
const movingSection = document.getElementById("moving");
const propBtn = document.getElementById("prop-button");

const staticDiv = document.getElementById("static-transform");
const stillBallSvg = document.getElementById("ball_still");
const stillRingSvg = document.getElementById("ring_still");
const stillPoiSvg = document.getElementById("poi_still");
const stillStaffBallSvg = document.getElementById("staff_still_ball");
const stillStaffCylinderSvg = document.getElementById("staff_still_cylinder");

const staffExtraOption = document.getElementById("checkboxDiv");
const staffEndColor = document.getElementById("dependently");
const staffShape = document.getElementById("staff-shape");

let current = svgStill;
let currentMov = svgStill;

function hidding(currentDisplay, newDisplay, moving = false) {
    currentDisplay.style.display = "none";
    newDisplay.style.display = "block";
    if (moving) {
        currentMov = newDisplay;
        return;
    }
    current = newDisplay;
}

function hideClub() {
    canvasMov.style.display = "none";
    svgMov.style.display = "none";
}

function hideMoving() {
    movingSection.style.display = "none";
}

function hideStaff() {
    changeColor.style.visibility = "hidden";
    staffExtraOption.style.display = "none";
    staffShape.style.display = "none";
}

propBtn.addEventListener('click', function () {
    const prop = document.getElementById("prop-options").value;
    if (prop === "club") {
        hideStaff();
        // bodyButton2.style.display = "none";
        movingSection.style.display = "block";
        changeColor.style.visibility = "visible";
        clubPart.innerHTML = "Club Parts";
        bodyButton.innerHTML = "Club Body";
        hidding(currentMov, svgMov, true);
        hidding(current, svgStill);


        staffExtraOption.style.display = "none";
        staffShape.style.display = "none";
    }
    else if (prop === "staff") {
        movingSection.style.display = "block";
        hideClub();
        staffShape.style.display = "block";
        staffExtraOption.style.display = "block";
        bodyButton2.style.display = "block";
        changeColor.style.visibility = "visible";
        clubPart.innerHTML = "Staff Parts";
        bodyButton.innerHTML = "Top End";
        // const staffOption = document.getElementById("staff-option").value;
        hidding(currentMov, svgMovStaffBall, true);
        hidding(current, stillStaffBallSvg); 
        // toggleEndStaff();
    } else if (prop === "ball") {
        hidding(current, stillBallSvg);
        hideMoving();
        hideStaff();
    } else if (prop === "poi") {
        movingSection.style.display = "block";
        changeColor.style.visibility = "hidden";
        hideClub();
        hideStaff();
        hidding(currentMov, svgMovPoi, true);
        hidding(current, stillPoiSvg);
    } else if (prop === "ring") {
        hidding(current, stillRingSvg);
        hideMoving();
        hideStaff();
    }
});

staffEndColor.addEventListener('click', function toggleEndStaff() {
    if (staffEndColor.checked) {
        bodyButton2.style.display = "none";
    } else {
        bodyButton2.style.display = "block";
    }
})

export { current, currentMov, hidding, stillBallSvg, stillPoiSvg, stillRingSvg, svgStill, stillStaffBallSvg, stillStaffCylinderSvg, staffEndColor };