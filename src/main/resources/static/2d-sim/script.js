// import { current, hidding } from './prop.js';
import { current, currentMov, hidding, canvasBall, canvasMov, canvasPoi, canvasRing, canvasStill, canvasStaffBall, canvasStaffCylinder, staffOption, svgStill, svgMov } from './moving.js';
import { stillBallSvg, stillPoiSvg, stillRingSvg, stillStaffBallSvg, stillStaffCylinderSvg, staffEndColor } from './prop.js';
// Use of AI (one of ChatGPT's solution when I was trying to understand testing) to change the variables that are needed on both moving.js and script.js to window.[name] - November 13th.
// type="module"


// const club = document.getElementById("clubBody");
// const handle = document.getElementById("clubHandle");
// const clubMov = document.getElementById("BodyMov");
// const handleMov = document.getElementById("HandleMov");

let club;
let handle;
let clubMov;
let handleMov;

// const slider = document.getElementById("colourSlider");
// const bodyButton = document.getElementById("bodyButton");
// const bodyButton2 = document.getElementById("bodyButton2");
// const handleButton = document.getElementById("handleButton");
let slider;
let bodyButton;
let bodyButton2;
let handleButton;

const staffTopBall = document.getElementById("staff-top_b");
const staffHandleBall = document.getElementById("staff-handle_b");
const staffBottomBall = document.getElementById("staff-bottom_b");

const staffTopBallMov = document.getElementById("staff-top-moving_b");
const staffHandleBallMov = document.getElementById("staff-handle-moving_b");
const staffBottomBallMov = document.getElementById("staff-bottom-moving_b");

const staffTopCylinder = document.getElementById("staff-top_c");
const staffHandleCylinder = document.getElementById("staff-handle_c");
const staffBottomCylinder = document.getElementById("staff-bottom_c");

const staffTopCylinderMov = document.getElementById("staff-top-moving_c");
const staffHandleCylinderMov = document.getElementById("staff-handle-moving_c");
const staffBottomCylinderMov = document.getElementById("staff-bottom-moving_c");


// let svgStill;
// let svgMov;

const svgMovPoi = document.getElementById("poi_moving");
const svgMovStaffBall = document.getElementById("staff_moving_ball");
const svgMovStaffCylinder = document.getElementById("staff_moving_cylinder");

let selectedPart = "body";
let bodyColour = 0;
let bodyColour2 = 0;
let handleColour = 0;

function toggleColor(prop) {
    let oppositeMode;
    const staffOption = document.getElementById("staff-option");
    if (prop === "club") {
        // console.log("currentMov:", currentMov);
        // console.log("svgMov:", svgMov);
        oppositeMode = svgStill;
        hidding(currentMov, svgMov, true);
    } else if (prop === "ball") {
        oppositeMode = stillBallSvg;
    } else if (prop === "ring") {
        oppositeMode = stillRingSvg;
    } else if (prop === "poi") {
        oppositeMode = stillPoiSvg;
        hidding(currentMov, svgMovPoi, true);
    } else if (prop === "staff" && staffOption.value === "ball") {
        oppositeMode = stillStaffBallSvg;
        hidding(currentMov, svgMovStaffBall, true);
    } else if (prop === "staff" && staffOption.value === "cylinder") {
        oppositeMode = stillStaffCylinderSvg;
        hidding(currentMov, svgMovStaffCylinder, true);
    } else {
        oppositeMode = current;
    }
    hidding(current, oppositeMode);
}

function initialize2() {
    // svgStill = document.getElementById("svg_still");
    // svgMov = document.getElementById("svg_moving");
    club = document.getElementById("clubBody");
    handle = document.getElementById("clubHandle");
    clubMov = document.getElementById("BodyMov");
    handleMov = document.getElementById("HandleMov");

    slider = document.getElementById("colourSlider");
    bodyButton = document.getElementById("bodyButton");
    bodyButton2 = document.getElementById("bodyButton2");
    handleButton = document.getElementById("handleButton");
bodyButton.addEventListener("click", function () {
    selectedPart = "body";
    slider.value = bodyColour;

    bodyButton.classList.add("active");
    bodyButton2.classList.remove("active");
    handleButton.classList.remove("active");
});

bodyButton2.addEventListener("click", function () {
    selectedPart = "body2";
    slider.value = bodyColour2;

    bodyButton2.classList.add("active");
    bodyButton.classList.remove("active");
    handleButton.classList.remove("active");
});

handleButton.addEventListener("click", function () {
    selectedPart = "handle";
    slider.value = handleColour;

    handleButton.classList.add("active");
    bodyButton2.classList.remove("active");
    bodyButton.classList.remove("active");
});

slider.addEventListener("input", function () {
    const prop = document.getElementById("prop-options").value;
    toggleColor(prop);
    if (prop === "club") {
        changeColor(club, handle);
        changeColor(clubMov, handleMov);
    } else if (prop === "staff") {
        changeColorStaff(staffTopBall, staffBottomBall, staffHandleBall, staffEndColor);
        changeColorStaff(staffTopCylinder, staffBottomCylinder, staffHandleCylinder, staffEndColor);
        changeColorStaff(staffTopBallMov, staffBottomBallMov, staffHandleBallMov, staffEndColor);
        changeColorStaff(staffTopCylinderMov, staffBottomCylinderMov, staffHandleCylinderMov, staffEndColor);
    } else {
        changeColorSingle(document.getElementById(`${prop}-color`));
        if (prop === "poi") {
            changeColorSingle(document.getElementById("poi-color_mov"));
            
        }
    }

});
}

function changeColor(body, handle) {
    // console.log("I was called");
    let colour = "hsl(" + slider.value + ", 100%, 50%)";
    if (selectedPart === "body") {
        if (body) {
            body.setAttribute("fill", colour);
        }
        bodyColour = slider.value;
        // hasCustomBodyColor = true;
    } else {
        if (handle) { 
            handle.setAttribute("fill", colour);
        }
        handleColour = slider.value;
        // hasCustomHandleColor = true;
    }
}

function changeColorSingle(body) {
    let colour = "hsl(" + slider.value + ", 100%, 50%)";
    body.setAttribute("fill", colour);
    bodyColour = slider.value;
}

function changeColorStaff(knob1, knob2, handle, option) {
    let colour = "hsl(" + slider.value + ", 100%, 50%)";
    if (selectedPart === "body") {
        knob1.setAttribute("fill", colour);
        if (option.checked === true) {
            knob2.setAttribute("fill", colour);
        }
        bodyColour = slider.value;
    } else if (selectedPart === "body2") {
        knob2.setAttribute("fill", colour);
        bodyColour2 = slider.value;
    } else {
        handle.setAttribute("fill", colour);
        handleColour = slider.value;
    }

}


function hslToHex(h, s, l) {
    l /= 100;
    const a = s * Math.min(l, 1 - l) / 100;
    const f = n => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
}

function hexToHSL(hex) {
    let result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return { h: 0, s: 100, l: 50 };
    let r = parseInt(result[1], 16) / 255;
    let g = parseInt(result[2], 16) / 255;
    let b = parseInt(result[3], 16) / 255;
    let max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;

    if (max === min) {
        h = s = 0; // achromatic
    } else {
        let d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function saveStateAndRedirect(event, targetUrl) {
    event.preventDefault();

    const bodyHex = hasCustomBodyColor
        ? hslToHex(parseFloat(typeof bodyColour !== 'undefined' ? bodyColour : 0), 100, 50)
        : DEFAULT_3D_BODY;

    const handleHex = hasCustomHandleColor
        ? hslToHex(parseFloat(typeof handleColour !== 'undefined' ? handleColour : 0), 100, 50)
        : DEFAULT_3D_HANDLE;

    const productTypeVal = document.getElementById('propTypeSelector')?.value || document.getElementById('productType')?.value || 'club';

    const rawEffect = document.getElementById('options')?.value
        || document.getElementById('effectSelect')?.value
        || document.getElementById('effect')?.value
        || 'none';
    const finalEffect = (isSolidColorMode || !hasCustomEffect) ? 'none' : rawEffect;

    const currentSelection = {
        UID: document.querySelector('input[name="UID"]')?.value || 'new',
        projectname: document.getElementById('projectname')?.value || document.getElementById('projectName')?.value || 'My Project',
        productType: productTypeVal,
        productColor: bodyHex,
        bodyColor: bodyHex,
        handleColor: handleHex,
        ballColor: productTypeVal === 'ball' ? bodyHex : '',

        brightness: 1,
        saturation: 1,
        effect: finalEffect
    };

    sessionStorage.setItem('tempSelection', JSON.stringify(currentSelection));
    window.location.href = targetUrl;
}

document.addEventListener("DOMContentLoaded", function () {

    // initialize2();

    const savedTempData = sessionStorage.getItem('tempSelection');
    if (savedTempData) {
        const data = JSON.parse(savedTempData);
        isSolidColorMode = (data.effect === 'none');

        const uidInput = document.querySelector('input[name="UID"]');
        if (uidInput && data.UID) uidInput.value = data.UID;

        const projInput = document.getElementById('projectname') || document.getElementById('projectName');
        if (projInput && data.projectname) projInput.value = data.projectname;

        const productTypeEl = document.getElementById('propTypeSelector') || document.getElementById('productType');
        if (productTypeEl && data.productType) {
            productTypeEl.value = data.productType;
            productTypeEl.dispatchEvent(new Event('change'));
        }

        const effectEl = document.getElementById('options') || document.getElementById('effectSelect') || document.getElementById('effect');
        if (effectEl && data.effect && data.effect !== 'none') {
            hasCustomEffect = true;
            effectEl.value = data.effect;
            effectEl.dispatchEvent(new Event('change'));
        }

        const bodyHex = data.bodyColor || data.productColor;
        const handleHex = data.handleColor;

        if (bodyHex && typeof hexToHSL === 'function') {
            hasCustomBodyColor = bodyHex.toLowerCase() !== DEFAULT_3D_BODY.toLowerCase();
            const bodyHsl = hexToHSL(bodyHex);
            bodyColour = bodyHsl.h;
            let bodyStr = `hsl(${bodyHsl.h}, ${bodyHsl.s}%, ${bodyHsl.l}%)`;
            if (typeof club !== 'undefined' && club) club.setAttribute("fill", bodyStr);
            if (typeof clubMov !== 'undefined' && clubMov) clubMov.setAttribute("fill", bodyStr);
        }

        if (handleHex && typeof hexToHSL === 'function') {
            hasCustomHandleColor = handleHex.toLowerCase() !== DEFAULT_3D_HANDLE.toLowerCase();
            const handleHsl = hexToHSL(handleHex);
            handleColour = handleHsl.h;
            let handleStr = `hsl(${handleHsl.h}, ${handleHsl.s}%, ${handleHsl.l}%)`;
            if (typeof handle !== 'undefined' && handle) handle.setAttribute("fill", handleStr);
            if (typeof handleMov !== 'undefined' && handleMov) handleMov.setAttribute("fill", handleStr);
        }

        if (typeof slider !== 'undefined' && slider) {
            slider.value = (typeof selectedPart !== 'undefined' && selectedPart === 'handle') ? handleColour : bodyColour;
        }

        sessionStorage.removeItem('tempSelection');
        console.log("Restored temporary selection successfully in 2D:", data);
        clickedButton.click();
    }

});

if (typeof bodyButton !== 'undefined' && bodyButton) {
    bodyButton.classList.add("active");
}

export { handleButton, bodyButton, bodyButton2, svgMovPoi, svgMovStaffBall, svgMovStaffCylinder, initialize2 };