// https://zetcode.com/canvas-api/rotate/. 31/10/26
// Use of AI (one of ChatGPT's solution when I was trying to understand testing) to change the variables that are needed on both moving.js and script.js to window.[name] - November 13th.
import { initializeProp } from './prop.js';
import { initialize2 } from './script.js';

let canvasMov;
let ctxMov;

let canvasStill;
let ctxStill;

let canvasBall;
let ctxBall;

let canvasRing;
let ctxRing;

let canvasPoi;
let ctxPoi;

let canvasPoiMov;
let ctxPoiMov;

let canvasStaffBall;
let ctxStaffBall;

let canvasStaffCylinder;
let ctxStaffCylinder;

let canvasStaffBallMov;
let ctxStaffBallMov;

let canvasStaffCylinderMov;
let ctxStaffCylinderMov;

let clickedButton;
let staffButton;
let staffOption;
    
let angleMov = 0;
let angleStill = 0;

const centerX = 101.5;
const centerY = 443;

let current;
let currentMov;
let svgStill;
let svgMov;

let svgMovPoi;
let svgMovStaffBall;
let svgMovStaffCylinder;
let stillBallSvg;
let stillRingSvg;
let stillPoiSvg;
let stillStaffBallSvg;
let stillStaffCylinderSvg;

let movingSection;
let club;
let handle;
let clubMov;
let handleMov;
let slider;
let bodyButton;
let bodyButton2;
let handleButton;

let staffTopBall;
let staffTopBallMov;
let staffHandleBall;
let staffHandleBallMov;
let staffBottomBall;
let staffBottomBallMov;
let staffTopCylinder;
let staffTopCylinderMov;
let staffHandleCylinder;
let staffHandleCylinderMov;
let staffBottomCylinder;
let staffBottomCylinderMov;


// let img;

function hidding(currentDisplay, newDisplay, moving = false) {
    // console.log("Current:", currentDisplay);
    // console.log("New:", newDisplay);
    currentDisplay.style.display = "none";
    newDisplay.style.display = "block";
    if (moving) {
        currentMov = newDisplay;
        return;
    }
    current = newDisplay;
//     console.log(canvasStill.id);
// console.log(getComputedStyle(canvasStill).display);
// console.log(canvasStill.getAttribute("style"));
}

function initialize() {
    // console.log("Initialize started");

    clickedButton = document.getElementById("view-button");
    staffButton = document.getElementById("staff-button");
    staffOption = document.getElementById("staff-option");

    canvasMov = document.getElementById('canvas_moving');
    ctxMov = canvasMov.getContext('2d');
    // console.log("Canvas:", canvasMov);
    // console.log("Context:", ctxMov)
    canvasStill = document.getElementById("canvas_still");
    ctxStill = canvasStill.getContext('2d');

    canvasBall = document.getElementById("canvas_ball");
    ctxBall = canvasBall.getContext('2d');

    canvasRing = document.getElementById("canvas_ring");
    ctxRing = canvasRing.getContext('2d');

    canvasPoi = document.getElementById("canvas_poi");
    ctxPoi = canvasPoi.getContext('2d');

    canvasPoiMov = document.getElementById("canvas_poi_moving");
    ctxPoiMov = canvasPoiMov.getContext('2d');

    canvasStaffBall = document.getElementById("canvas_staff_ball");
    ctxStaffBall = canvasStaffBall.getContext('2d');

    canvasStaffCylinder = document.getElementById("canvas_staff_cylinder");
    ctxStaffCylinder = canvasStaffCylinder.getContext('2d');

    canvasStaffBallMov = document.getElementById("canvas_staff_ball_moving");
    ctxStaffBallMov = canvasStaffBallMov.getContext('2d');

    canvasStaffCylinderMov = document.getElementById("canvas_staff_cylinder_moving");
    ctxStaffCylinderMov = canvasStaffCylinderMov.getContext('2d');

    // img = document.getElementById("img");
    
    svgStill = document.getElementById("svg_still");
    svgMov = document.getElementById("svg_moving");
    
    svgMovPoi = document.getElementById("poi_moving");
    svgMovStaffBall = document.getElementById("staff_moving_ball");
    svgMovStaffCylinder = document.getElementById("staff_moving_cylinder");
    stillBallSvg = document.getElementById("ball_still");
    stillRingSvg = document.getElementById("ring_still");
    stillPoiSvg = document.getElementById("poi_still");
    stillStaffBallSvg = document.getElementById("staff_still_ball");
    stillStaffCylinderSvg = document.getElementById("staff_still_cylinder");

    movingSection = document.getElementById("moving");
    club = document.getElementById("clubBody");
    handle = document.getElementById("clubHandle");
    clubMov = document.getElementById("BodyMov");
    handleMov = document.getElementById("HandleMov");
    slider = document.getElementById("colourSlider");
    bodyButton = document.getElementById("bodyButton");
    bodyButton2 = document.getElementById("bodyButton2");
    handleButton = document.getElementById("handleButton");

    
    staffTopBall = document.getElementById("staff-top_b");
    staffHandleBall = document.getElementById("staff-handle_b");
    staffBottomBall = document.getElementById("staff-bottom_b");

    staffTopBallMov = document.getElementById("staff-top-moving_b");
    staffHandleBallMov = document.getElementById("staff-handle-moving_b");
    staffBottomBallMov = document.getElementById("staff-bottom-moving_b");

    staffTopCylinder = document.getElementById("staff-top_c");
    staffHandleCylinder = document.getElementById("staff-handle_c");
    staffBottomCylinder = document.getElementById("staff-bottom_c");

    staffTopCylinderMov = document.getElementById("staff-top-moving_c");
    staffHandleCylinderMov = document.getElementById("staff-handle-moving_c");
    staffBottomCylinderMov = document.getElementById("staff-bottom-moving_c");

    current = svgStill;
    currentMov = svgMov;
    
    // Start animation
    drawClub(ctxMov, angleMov, "moving");
    drawClub(ctxStill, angleStill, "still");
    drawBall(ctxBall, angleStill);
    drawRing(ctxRing, angleStill);
    drawPoi(ctxPoi, angleStill);
    drawPoi(ctxPoiMov, angleMov);
    drawStaffBall(ctxStaffBall, angleStill);
    drawStaffBall(ctxStaffBallMov, angleMov);
    drawStaffCylinder(ctxStaffCylinder, angleStill);
    drawStaffCylinder(ctxStaffCylinderMov, angleMov);

function drawClub(ctx, angle, type) {
    const img = document.getElementById("img");
    ctx.save();

    ctx.beginPath();
    ctx.fillStyle = "rgb(231, 231, 250)";
    ctx.fillRect(87, 113, 20, 7);
	ctx.moveTo(90, 120);
	ctx.lineTo(90, 223);
	ctx.lineTo(103, 323);
	ctx.lineTo(103, 120);
	ctx.moveTo(90, 230);

	ctx.bezierCurveTo(55, 290, 70, 350, 83, 365);
	ctx.lineTo(100, 365);
	ctx.bezierCurveTo(115, 350, 130, 290, 103, 230);
    ctx.closePath();
    ctx.clip();

    ctx.setTransform(1,0,0,1,0,0);
    ctx.translate(centerX, centerY);
    ctx.rotate(angle);
    ctx.translate(-centerX, -centerY);	

    // To  wait for the image to load: https://stackoverflow.com/questions/42515769/how-to-wait-for-loading-images-in-canvas
    if (img.complete) {
        ctx.drawImage(img, -230, 120);
    }
    ctx.restore();

    // Increase angle for next frame
    if (type == "moving") {
        angle += 0.01 * (window.jestersSpeed ?? 1);
    } else if (type == "still") {
        angle += 0.0075;
    }

    if (angle > Math.PI * 2) {
        angle = 0;
    }
    
    // Request next animation frame
    // ChatGPT November 7th, 2026, "How can I pass the variable ctx = canvas.getContext('2d') as a parameter of my draw function". Solve the issue of not being able to pass the variable ctx as a paramter, or getting it flagged as an infinite loop. I used it for the requestAnimationFrame
    requestAnimationFrame(() => drawClub(ctx, angle, type));
}

function drawBall(ctx, angle) {
    const img = document.getElementById("img");
    ctx.save();
    ctx.beginPath();
    // To draw a circle https://www.w3schools.com/graphics/canvas_circles.asp
    ctx.arc(85, 200, 60, 0, 2 * Math.PI);
    ctx.closePath();
    ctx.clip();

    ctx.setTransform(1,0,0,1,0,-100);
    ctx.translate(centerX, centerY);
    ctx.rotate(angle);
    ctx.translate(-centerX, -centerY);	

    if (img.complete) {
        ctx.drawImage(img, -230, 120);
    }
    ctx.restore();
    // Increase angle for next frame
    angle += 0.0075;
    if (angle > Math.PI * 2) {
        angle = 0;
    }
    // Request next animation frame
    requestAnimationFrame(() => drawBall(ctx, angle));
}

function drawRing(ctx, angle) {
    const img = document.getElementById("img");
    ctx.save();
    ctx.beginPath();
    // To draw a ring. https://www.youtube.com/watch?v=gLtKs3sTHso
    ctx.arc(110, 200, 110, 0, Math.PI * 2);
    ctx.arc(110, 200, 80, 0, Math.PI * 2);
    ctx.closePath(); 
    ctx.clip("evenodd");

    ctx.setTransform(1,0,0,1,10,-240);
    ctx.translate(centerX, centerY);
    ctx.rotate(angle);
    ctx.translate(-centerX, -centerY);	

    if (img.complete) {
        ctx.drawImage(img, -230, 120);
    }
    ctx.restore();
    // Increase angle for next frame
    angle += 0.0075;
    if (angle > Math.PI * 2) {
        angle = 0;
    }
    // Request next animation frame
    requestAnimationFrame(() => drawRing(ctx, angle));
}

function drawPoi(ctx, angle) {
    const img = document.getElementById("img");
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(65, 140);
    ctx.lineTo(65, 260);
    ctx.lineWidth = 4;
    ctx.strokeStyle = "grey";
    ctx.stroke();
    ctx.closePath();
    ctx.arc(65, 290, 30, 0, 2 * Math.PI);
    ctx.closePath();
    ctx.clip();

    ctx.setTransform(1,0,0,1,0,15);
    ctx.translate(centerX, centerY);
    ctx.rotate(angle);
    ctx.translate(-centerX, -centerY);	

    if (img.complete) {
        ctx.drawImage(img, -230, 120);
    }
    ctx.restore();
    // Increase angle for next frame
    angle += 0.0075;
    if (angle > Math.PI * 2) {
        angle = 0;
    }
    // Request next animation frame
    requestAnimationFrame(() => drawPoi(ctx, angle));
}

function drawStaffBall(ctx, angle) {
    const img = document.getElementById("img");
    ctx.save();
    ctx.beginPath();
    ctx.arc(80, 70, 25, 0, 2 * Math.PI);
    ctx.rect(75, 95, 10, 200);
    ctx.arc(80, 320, 25, 0, 2 * Math.PI);
    ctx.closePath();
    ctx.clip();

    ctx.setTransform(3,0,0,3,0,-700);
    ctx.translate(centerX, centerY);
    ctx.rotate(angle);
    ctx.translate(-centerX, -centerY);	

    if (img.complete) {
        ctx.drawImage(img, -230, 120);
    }
    ctx.restore();
    // Increase angle for next frame
    angle += 0.0075;
    if (angle > Math.PI * 2) {
        angle = 0;
    }
    // Request next animation frame
    requestAnimationFrame(() => drawStaffBall(ctx, angle));
}

function drawStaffCylinder(ctx, angle) {
    const img = document.getElementById("img");
    ctx.save();
    ctx.beginPath();
    ctx.rect(62, 45, 25, 50);
    ctx.rect(70, 95, 10, 200);
    ctx.rect(62, 290, 25, 50);
    ctx.closePath();
    ctx.clip();

    ctx.setTransform(3,0,0,3,0,-700);
    ctx.translate(centerX, centerY);
    ctx.rotate(angle);
    ctx.translate(-centerX, -centerY);	

    if (img.complete) {
        ctx.drawImage(img, -230, 120);
    }
    ctx.restore();
    // Increase angle for next frame
    angle += 0.0075;
    if (angle > Math.PI * 2) {
        angle = 0;
    }
    // Request next animation frame
    requestAnimationFrame(() => drawStaffCylinder(ctx, angle));
}


function changeStaff(current, shape) {
    if (shape === "ball") {
        hidding(currentMov, svgMovStaffBall, true);
        hidding(current, stillStaffBallSvg);
    } else {
        hidding(currentMov, svgMovStaffCylinder, true);
        hidding(current, stillStaffCylinderSvg);
    }
}

clickedButton.addEventListener('click', function () {
	const mode = document.getElementById("options").value;
    const prop = document.getElementById("prop-options").value;
    const staffOption2 = document.getElementById("staff-option").value;
    let i = 5;
    if(mode === "none"){
        if (prop === "club") {
            svgStill.style.display = "block";
            svgMov.style.display = "block";
        } else if (prop === "poi") {
            svgMov.style.display = "none";
            stillPoiSvg.style.display = "block";
            svgMovPoi.style.display = "block";
        } else if (prop === "staff" && staffOption2 === "ball") {
            svgMov.style.display = "none";
            stillStaffBallSvg.style.display = "block";
            svgMovStaffBall.style.display = "block";
        } else if (prop === "staff" && staffOption2 === "cylinder") {
            svgMov.style.display = "none";
            stillStaffCylinderSvg.style.display = "block";
            svgMovStaffCylinder.style.display = "block";
        }

        canvasStill.style.display = "none";
        canvasMov.style.display = "none";
        canvasPoi.style.display = "none";
        canvasPoiMov.style.display = "none";
        canvasStaffBall.style.display = "none";
        canvasStaffBallMov.style.display = "none";
        canvasStaffCylinder.style.display = "none";
        canvasStaffCylinderMov.style.display = "none";
        return;
    }
	img.src=`img/${mode}.png`;

    if (prop === "club") {
        hidding(svgStill, canvasStill);
        hidding(svgMov, canvasMov, true);
        svgMov.style.display = "none";
        canvasMov.style.display = "block";
        canvasStill.style.display = "block";
        canvasStaffBall.style.display = "none";
        canvasStaffCylinder.style.display = "none";
        canvasPoi.style.display = "none";
    } else if (prop === "ball") {
        hidding(stillBallSvg, canvasBall);
        canvasRing.style.display = "none";
        canvasPoi.style.display = "none";
        canvasStaffBall.style.display = "none";
        canvasStaffCylinder.style.display = "none";
        canvasBall.style.display = "block";
    } else if (prop === "ring") {
        hidding(stillRingSvg, canvasRing);
        canvasBall.style.display = "none";
        canvasPoi.style.display = "none";
        canvasStaffBall.style.display = "none";
        canvasStaffCylinder.style.display = "none";
        canvasRing.style.display = "block";
    } else if (prop === "poi") {
        hidding(currentMov, canvasPoiMov, true);
        hidding(stillPoiSvg, canvasPoi);
        svgMovPoi.style.display = "none";
        canvasRing.style.display = "none";
        canvasBall.style.display = "none";
        canvasStaffBall.style.display = "none";
        canvasStaffCylinder.style.display = "none";
        canvasPoi.style.display = "block";
        canvasPoiMov.style.display = "block";
    } else if (prop === "staff") {
        svgMovStaffBall.style.display = "none";
        svgMovStaffCylinder.style.display = "none";
        stillStaffBallSvg.style.display = "none";
        stillStaffCylinderSvg.style.display = "none";
        if (staffOption2 === "ball") {
            hidding(currentMov, canvasStaffBallMov, true);
            hidding(current, canvasStaffBall);
            canvasStaffBall.style.display = "block";
        } else {
            hidding(currentMov, canvasStaffCylinderMov, true);
            hidding(current, canvasStaffCylinder);
            canvasStaffCylinder.style.display = "block";
        }
        canvasRing.style.display = "none";
        canvasBall.style.display = "none";
        canvasPoi.style.display = "none";
    }
});

staffButton.addEventListener('click', function() {
    changeStaff(current, staffOption.value);
});
}

function initializeMain() {
    initialize();
    initialize2();
    initializeProp();
}

// Automatically initialize when HTML is ready
document.addEventListener("DOMContentLoaded", initializeMain);


export { canvasBall, canvasMov, canvasPoi, canvasRing, canvasStill, canvasStaffBall, canvasStaffCylinder, staffButton, staffOption, initializeMain, clickedButton, current, currentMov, hidding, svgStill, svgMov, svgMovPoi, svgMovStaffBall, svgMovStaffCylinder, stillBallSvg, stillPoiSvg, stillRingSvg, stillStaffBallSvg, stillStaffCylinderSvg, movingSection, club, clubMov, handle, handleMov, slider, bodyButton, bodyButton2, handleButton, staffBottomBall, staffBottomBallMov, staffBottomCylinder, staffBottomCylinderMov, staffHandleBall, staffHandleBallMov, staffHandleCylinder, staffHandleCylinderMov, staffTopBall, staffTopBallMov, staffTopCylinder, staffTopCylinderMov }