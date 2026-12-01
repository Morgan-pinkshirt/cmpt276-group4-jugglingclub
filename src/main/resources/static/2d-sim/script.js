import { current, currentMov, hidding, canvasBall, canvasMov, canvasPoi, canvasRing, canvasStill, canvasStaffBall, canvasStaffCylinder, staffOption, svgMov, svgMovPoi, svgMovStaffBall, svgMovStaffCylinder, stillBallSvg, stillPoiSvg, stillRingSvg, svgStill, stillStaffBallSvg, stillStaffCylinderSvg, club, clubMov, handle, handleMov, slider, bodyButton, bodyButton2, handleButton, staffBottomBall, staffBottomBallMov, staffBottomCylinder, staffBottomCylinderMov, staffHandleBall, staffHandleBallMov, staffHandleCylinder, staffHandleCylinderMov, staffTopBall, staffTopBallMov, staffTopCylinder, staffTopCylinderMov  } from './moving.js';
import { staffEndColor } from './prop.js';
// Use of AI (one of ChatGPT's solution when I was trying to understand testing) to change the variables that are needed on both moving.js and script.js to window.[name] - November 13th.

let selectedPart = "body";
let bodyColour = 0;
let bodyColour2 = 0;
let handleColour = 0;

let hasCustomBodyColor = false;
let hasCustomHandleColor = false;
let hasCustomBody2Color = false;   // staff bottom knob
let hasCustomEffect = false;
let isSolidColorMode = true;

const DEFAULT_3D_BODY = '#808080';
const DEFAULT_3D_HANDLE = '#ffffff';

function resetDefault() {
    selectedPart = "body";
    bodyColour = 0;
    bodyColour2 = 0;
    handleColour = 0;
}

function resetClub() {
        club.setAttribute("fill", "grey");
        handle.setAttribute("fill", "white");
        clubMov.setAttribute("fill", "grey");
        handleMov.setAttribute("fill", "white");
}

function resetBall() {
    document.getElementById(`ball-color`).setAttribute("fill", "grey");
}

function resetRing() {
    document.getElementById(`ring-color`).setAttribute("stroke", "grey");
}

function resetPoi() {
    document.getElementById(`poi-color`).setAttribute("fill", "grey");
    document.getElementById(`poi-color_mov`).setAttribute("fill", "grey");
}
function resetStaff() {
    staffTopBall.setAttribute("fill", "grey");
    staffBottomBall.setAttribute("fill", "grey");
    staffHandleBall.setAttribute("fill", "white");
    staffTopBallMov.setAttribute("fill", "grey");
    staffBottomBallMov.setAttribute("fill", "grey");
    staffHandleBallMov.setAttribute("fill", "white");
    staffTopCylinder.setAttribute("fill", "grey");
    staffBottomCylinder.setAttribute("fill", "grey");
    staffHandleCylinder.setAttribute("fill", "white");
    staffTopCylinderMov.setAttribute("fill", "grey");
    staffBottomCylinderMov.setAttribute("fill", "grey");
    staffHandleCylinderMov.setAttribute("fill", "white");
}

function toggleColor(prop) {
    let oppositeMode;
    const staffOption = document.getElementById("staff-option");
    if (prop === "club") {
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
        changeColorSingle(document.getElementById(`${prop}-color`), prop);
        if (prop === "poi") {
            changeColorSingle(document.getElementById("poi-color_mov"));
            
        }
    }
});
}

function changeColor(body, handle) {
    let colour = "hsl(" + slider.value + ", 100%, 50%)";
    if (selectedPart === "body") {
        if (body) {
            body.setAttribute("fill", colour);
        }
        bodyColour = slider.value;
    } else {
        if (handle) { 
            handle.setAttribute("fill", colour);
        }
        handleColour = slider.value;
    }
}

function changeColorSingle(body, prop = "poi") {
    let colour = "hsl(" + slider.value + ", 100%, 50%)";

    if (body && prop !== "ring") body.setAttribute("fill", colour);
    if (body && prop === "ring") {
        body.setAttribute("stroke", colour);
    }

    bodyColour = slider.value;
    hasCustomBodyColor = true;
}

function changeColorStaff(knob1, knob2, handle, option) {
    let colour = "hsl(" + slider.value + ", 100%, 50%)";

    if (selectedPart === "body") {
        knob1.setAttribute("fill", colour);

        if (option.checked === true) {
            knob2.setAttribute("fill", colour);
        }

        bodyColour = slider.value;
        hasCustomBodyColor = true;

    } else if (selectedPart === "body2") {
        knob2.setAttribute("fill", colour);
        bodyColour2 = slider.value;
        hasCustomBody2Color = true;

    } else {
        if (handle) handle.setAttribute("fill", colour);

        handleColour = slider.value;
        hasCustomHandleColor = true;
    }
}

const effectSelectEl =
    document.getElementById("options") ||
    document.getElementById("effectSelect") ||
    document.getElementById("effect");

if (effectSelectEl) {
    effectSelectEl.addEventListener("change", function () {
        hasCustomEffect = true;

        if (this.value && this.value !== "none") {
            isSolidColorMode = false;
        }
    });
}

const viewEffectBtn = document.getElementById("view-button");

if (viewEffectBtn) {
    viewEffectBtn.addEventListener("click", function () {
        isSolidColorMode = false;
    });
}

const resetSimBtn = document.getElementById("reset-simulator");

if (resetSimBtn) {
    resetSimBtn.addEventListener("click", function () {
        hasCustomBodyColor = false;
        hasCustomHandleColor = false;
        hasCustomBody2Color = false;
        isSolidColorMode = false;
        hasCustomEffect = false;
        bodyColour = 0;
        handleColour = 0;
    });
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

// Hue of the 2D colour slider -> hex colour (the 2D props use hsl(hue, 100%, 50%))
function hueToHex(hue) {
    return hslToHex(parseFloat(hue) || 0, 100, 50);
}

function saveStateAndRedirect(event, targetUrl) {
    event.preventDefault();

    // body = club body / ball / ring / poi head / staff top knob
    const bodyHex = hasCustomBodyColor ? hueToHex(bodyColour) : DEFAULT_3D_BODY;
    // handle = club handle / staff shaft
    const handleHex = hasCustomHandleColor ? hueToHex(handleColour) : DEFAULT_3D_HANDLE;

    const productTypeVal = document.getElementById('prop-options')?.value || 'club';

    // Staff: bottom knob is the same as the top when "same colour" is ticked
    const sameEnds = document.getElementById('dependently')?.checked;
    const knob2Hex = sameEnds
        ? bodyHex
        : (hasCustomBody2Color ? hueToHex(bodyColour2) : DEFAULT_3D_BODY);
    const knobType = document.getElementById('staff-option')?.value === 'cylinder' ? 'cylinder' : 'ball';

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
        // Colours of the other props, read by the 3D page (state.js)
        ballColor: bodyHex,
        ringColor: bodyHex,
        poiHeadColor: bodyHex,
        poiTetherColor: '#ffffff', // the 2D poi tether is always white
        knobType: knobType,
        colorKnob1: bodyHex,
        colorKnob2: knob2Hex,
        colorStaff: handleHex,

        brightness: 1,
        saturation: 1,
        effect: finalEffect
    };

    sessionStorage.setItem('tempSelection', JSON.stringify(currentSelection));
    window.location.href = targetUrl;
}
// script.js is a module, so the page's onclick="saveStateAndRedirect(...)" needs it on window
window.saveStateAndRedirect = saveStateAndRedirect;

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

        const productTypeEl = document.getElementById('prop-options');
        if (productTypeEl && data.productType) {
            productTypeEl.value = data.productType;
        }

        const effectEl = document.getElementById('options') || document.getElementById('effectSelect') || document.getElementById('effect');
        if (effectEl && data.effect && data.effect !== 'none') {
            hasCustomEffect = true;
            effectEl.value = data.effect;
            effectEl.dispatchEvent(new Event('change'));
        }

        const type = data.productType || 'club';
        // Main colour of each prop type, as sent by the 3D page
        const mainHex = (type === 'ball' ? data.ballColor
            : type === 'ring' ? data.ringColor
            : type === 'poi' ? data.poiHeadColor
            : type === 'staff' ? data.colorKnob1
            : data.bodyColor) || data.bodyColor || data.productColor;
        const handleHex = type === 'staff'
            ? (data.colorStaff || data.handleColor)
            : data.handleColor;
        const knob2Hex = data.colorKnob2 || mainHex;

        if (mainHex) {
            hasCustomBodyColor = mainHex.toLowerCase() !== DEFAULT_3D_BODY.toLowerCase();
            bodyColour = hexToHSL(mainHex).h;
        }
        if (handleHex) {
            hasCustomHandleColor = handleHex.toLowerCase() !== DEFAULT_3D_HANDLE.toLowerCase();
            handleColour = hexToHSL(handleHex).h;
        }
        if (type === 'staff' && knob2Hex) {
            hasCustomBody2Color = knob2Hex.toLowerCase() !== DEFAULT_3D_BODY.toLowerCase();
            bodyColour2 = hexToHSL(knob2Hex).h;
            const staffOptionEl = document.getElementById('staff-option');
            if (staffOptionEl && data.knobType) staffOptionEl.value = data.knobType;
            const sameEndsEl = document.getElementById('dependently');
            if (sameEndsEl) sameEndsEl.checked = knob2Hex.toLowerCase() === (mainHex || '').toLowerCase();
        }

        // Paint the SVGs by id (moving.js may not have set its variables yet at this point)
        const paint = (id, hex, attr = 'fill') => {
            const el = document.getElementById(id);
            if (el && hex) el.setAttribute(attr, hex);
        };
        if (type === 'club') {
            ['clubBody', 'BodyMov'].forEach((id) => paint(id, mainHex));
            ['clubHandle', 'HandleMov'].forEach((id) => paint(id, handleHex));
        } else if (type === 'ball') {
            paint('ball-color', mainHex);
        } else if (type === 'ring') {
            paint('ring-color', mainHex, 'stroke');
        } else if (type === 'poi') {
            paint('poi-color', mainHex);
            paint('poi-color_mov', mainHex);
        } else if (type === 'staff') {
            ['_b', '_c'].forEach((s) => {
                paint('staff-top' + s, mainHex);
                paint('staff-top-moving' + s, mainHex);
                paint('staff-bottom' + s, knob2Hex);
                paint('staff-bottom-moving' + s, knob2Hex);
                paint('staff-handle' + s, handleHex);
                paint('staff-handle-moving' + s, handleHex);
            });
        }

        const sliderEl = document.getElementById('colourSlider');
        if (sliderEl) sliderEl.value = bodyColour;

        sessionStorage.removeItem('tempSelection');
        requestAnimationFrame(() => {
        const propButton = document.getElementById('prop-button');
        const effectButton = document.getElementById('view-button');

        if (propButton) {
            propButton.click();
        }

        // The prop button always shows the ball-knob staff: switch shape if the design uses cylinders
        const staffButtonEl = document.getElementById('staff-button');
        if (type === 'staff' && data.knobType === 'cylinder' && staffButtonEl) {
            staffButtonEl.click();
        }

        if (data.effect && data.effect !== 'none' && effectButton) {
            effectButton.click();
        }

        console.log("Restored temporary selection successfully in 2D:", data);
    });
    }
});

// if (typeof bodyButton !== 'undefined' && bodyButton) {
//     bodyButton.classList.add("active");
// }

export { initialize2, toggleColor, resetDefault, resetClub, resetBall, resetRing, resetPoi, resetStaff };