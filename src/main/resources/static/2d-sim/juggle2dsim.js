console.log("found this script!");
console.log("product color = " + document.getElementById("productcolor").value);
console.log("body color =" + document.getElementById("bodycolor").value);
console.log("product type =" + document.getElementById("producttype").value);
console.log("effect = " +document.getElementById("effect").value )
const canvasStill1 = document.getElementById("canvas_still1");
const ctxStill1 = canvasStill1.getContext('2d');
const canvasStill2 = document.getElementById("canvas_still2");
const ctxStill2 = canvasStill2.getContext('2d');
const canvasStill3 = document.getElementById("canvas_still3");
const ctxStill3 = canvasStill3.getContext('2d');
const img = document.getElementById("img");

const club = document.getElementById("clubBody1");
const handle = document.getElementById("clubHandle1");

const canvasBall1 = document.getElementById("canvas_ball1");
const ctxBall1 = canvasBall1.getContext('2d');
const canvasBall2 = document.getElementById("canvas_ball2");
const ctxBall2 = canvasBall2.getContext('2d');
const canvasBall3 = document.getElementById("canvas_ball3");
const ctxBall3 = canvasBall3.getContext('2d');

const canvasRing1 = document.getElementById("canvas_ring1");
const ctxRing1 = canvasRing1.getContext('2d');

const canvasRing2 = document.getElementById("canvas_ring2");
const ctxRing2 = canvasRing2.getContext('2d');

const canvasRing3 = document.getElementById("canvas_ring3");
const ctxRing3 = canvasRing3.getContext('2d');


const canvasPoi1 = document.getElementById("canvas_poi1");
const ctxPoi1 = canvasPoi1.getContext('2d');

const canvasPoi2 = document.getElementById("canvas_poi2");
const ctxPoi2 = canvasPoi2.getContext('2d');

const canvasPoi3 = document.getElementById("canvas_poi3");
const ctxPoi3 = canvasPoi3.getContext('2d');

const canvasStaff1 = document.getElementById("canvas_staff1");
const ctxStaff1 = canvasStaff1.getContext('2d');
const canvasStaff2 = document.getElementById("canvas_staff2");
const ctxStaff2 = canvasStaff2.getContext('2d');
const canvasStaff3 = document.getElementById("canvas_staff3");
const ctxStaff3 = canvasStaff3.getContext('2d');

const svgStill = document.getElementById("svg_club");

let current = svgStill;

const stillBallSvg = document.getElementById("ball");
const stillRingSvg = document.getElementById("ring");
const stillPoiSvg = document.getElementById("poi");
const stillStaffSvg = document.getElementById("staff");

let colour;
window.modeName = document.getElementById("mode_name");


function hidding(currentDisplay, newDisplay) {
    console.log("currentDisplay =" + currentDisplay +" and newDisplay =" + newDisplay);
    currentDisplay.style.display = "none";
    newDisplay.style.display = "block";
    current = newDisplay;
}

function numberTen(mode) {
    if (mode[4] != "_") {
        modeName.innerHTML += mode[4];
        return 6;
    }
    return 5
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
function changeColor(body) {
    // toggleColor(current);
    
        colour = hexToHSL(document.getElementById("bodycolor").value);
        
        body.setAttribute("fill", `hsl(${colour.h}, ${colour.s}%, ${colour.l}%)`);
        document.getElementById("clubBody2").setAttribute("fill", `hsl(${colour.h}, ${colour.s}%, ${colour.l}%)`);
        document.getElementById("clubBody3").setAttribute("fill", `hsl(${colour.h}, ${colour.s}%, ${colour.l}%)`);

        colour = hexToHSL(document.getElementById("productcolor").value);
        handle.setAttribute("fill", `hsl(${colour.h}, ${colour.s}%, ${colour.l}%)`);
        document.getElementById("clubHandle2").setAttribute("fill", `hsl(${colour.h}, ${colour.s}%, ${colour.l}%)`);
        document.getElementById("clubHandle3").setAttribute("fill", `hsl(${colour.h}, ${colour.s}%, ${colour.l}%)`);

    

}

function changeColorSingle(body) {
    colour = hexToHSL(document.getElementById("bodycolor").value);
    console.log("colour is" + `hsl(${colour.h}, ${colour.s}%, ${colour.l}%)`);
    body.setAttribute("fill", `hsl(${colour.h}, ${colour.s}%, ${colour.l}%)`);
    
}
function changeColorring(body) {
    colour = hexToHSL(document.getElementById("bodycolor").value);
    console.log("colour is" + `hsl(${colour.h}, ${colour.s}%, ${colour.l}%)`);
    body.setAttribute("stroke", `hsl(${colour.h}, ${colour.s}%, ${colour.l}%)`);
    
}


function changeColorStaff(knob1, knob2, handle) {
    // toggleColor(current);
        
   
        colour = hexToHSL(document.getElementById("bodycolor").value);
        knob1.setAttribute("fill", `hsl(${colour.h}, ${colour.s}%, ${colour.l}%)`);
        knob2.setAttribute("fill", `hsl(${colour.h}, ${colour.s}%, ${colour.l}%)`);
        
    
        colour = hexToHSL(document.getElementById("productcolor").value);
        handle.setAttribute("fill", `hsl(${colour.h}, ${colour.s}%, ${colour.l}%)`);
    

}

function toggleColor(prop) {
    let oppositeMode;
    if (prop === "club") {
        console.log("prop popped:"+ prop);
        oppositeMode = svgStill;
    } else if (prop === "ball") {
        console.log("prop popped:"+ prop);
        oppositeMode = stillBallSvg;
    } else if (prop === "ring") {
        console.log("prop popped:"+ prop);
        oppositeMode = stillRingSvg;
    } else if (prop === "poi") {
        console.log("prop popped:"+ prop);
        oppositeMode = stillPoiSvg;
    } else if (prop === "staff") {
        console.log("prop popped:"+ prop);
        oppositeMode = stillStaffSvg;
    } else {
        
        oppositeMode = current;
    }
    // console.log("this is opposite");
     console.log("this is current:"+current +"this is opp="+ oppositeMode);
    
    hidding(current, oppositeMode);
}

function setcolor(){
    const prop = document.getElementById("producttype").value;
    // hidding(current, newDisplay);
    console.log("prop =" +prop);
    toggleColor(prop);
    if (prop === "club") {
        console.log("club ="+club);
        changeColor(club);
    } else if (prop === "staff") {
        changeColorStaff(document.getElementById(`staff-top1`), document.getElementById(`staff-bottom1`), document.getElementById(`staff-handle1`));
        changeColorStaff(document.getElementById(`staff-top2`), document.getElementById(`staff-bottom2`), document.getElementById(`staff-handle2`));
        changeColorStaff(document.getElementById(`staff-top3`), document.getElementById(`staff-bottom3`), document.getElementById(`staff-handle3`));

        console.log(current);
        toggleColor(current);
        // current = newDisplay;
    } else if(prop === "ring"){
        console.log(current);
        console.log("id is " + document.getElementById(`${prop}-color1`));
        changeColorring(document.getElementById(`${prop}-color1`));
        changeColorring(document.getElementById(`${prop}-color2`));
        changeColorring(document.getElementById(`${prop}-color3`));
        console.log(current);
        toggleColor(current);
        // current = newDisplay;
    }else{
        console.log(current);
        console.log("id is " + document.getElementById(`${prop}-color1`));
        changeColorSingle(document.getElementById(`${prop}-color1`));
        changeColorSingle(document.getElementById(`${prop}-color2`));
        changeColorSingle(document.getElementById(`${prop}-color3`));
        console.log(current);
        toggleColor(current);
        
    }
    if(document.getElementById("effect").value !== "none"){

    }
}

// TODO: 

function applyeffect(){
    const mode = document.getElementById("options").value;
    const prop = document.getElementById("producttype").value;

    console.log("mode is " + mode);
    if(mode == "none"){
        canvasStill1.style.display = "none";
        canvasStill2.style.display = "none";
        canvasStill3.style.display = "none";
         canvasBall1.style.display = "none";
         canvasBall2.style.display = "none";
         canvasBall3.style.display = "none";
    canvasPoi1.style.display = "none";
    canvasPoi2.style.display = "none";
    canvasPoi3.style.display = "none";

    canvasStaff1.style.display = "none";
    canvasStaff2.style.display = "none";
    canvasStaff3.style.display = "none";

    canvasRing1.style.display = "none";
    canvasRing2.style.display = "none";
    canvasRing3.style.display = "none";
        return;
    }
    console.log("mode passed");
    let i = 5;
    if (mode[1] == 1 && mode[2] != 3) {
        modeName.innerHTML = `Page 1 - #${mode[3]}`;
        i = numberTen(mode);
    } else if (mode[1] == 2) {
        modeName.innerHTML = `Page 2 - #${mode[3]}`;
        i = numberTen(mode);
    } else if (mode[1] == 3) {
        modeName.innerHTML = `Page 3 - #${mode[3]}`;
        i = numberTen(mode);
    } else if (mode[1] == 1 && mode[2] == 3) {

        modeName.innerHTML = `Page 13 - #${mode[4]}`;
        if (mode[5] != "_") {
            i = 6;
            modeName.innerHTML += mode[5];
            i = 7;
        }
    }
    modeName.innerHTML += ` - ${mode[i].toUpperCase()}`;
    i++;
    while (i < mode.length) {
        if (mode[i] == "_") {
            modeName.innerHTML += ` ${mode[i+1].toUpperCase()}`;
            i++;
        // } else if (mode[i] == "-") {
        //     modeName.innerHTML += "/";
        } else {
            modeName.innerHTML += mode[i]; 
        }
        i++;
    }
	img.src=`2d-sim/img/${mode}.png`;
    // angle = 0;

    if (prop === "club") {
        console.log("prop popped:"+ prop);
        hidding(svgStill, canvasStill1);
        // window.svgStill.style.display = "none";
        canvasStill1.style.display = "block";
        canvasStill2.style.display = "block";
        canvasStill3.style.display = "block";
        
        // window.modeName.style.visibility = "visible";
    } else if (prop === "ball") {
        console.log("prop popped:"+ prop);
        hidding(stillBallSvg, canvasBall1);
        
        canvasBall1.style.display = "block";
        canvasBall2.style.display = "block";
        canvasBall3.style.display = "block";
    } else if (prop === "ring") {
        console.log("prop popped:"+ prop);
        hidding(stillRingSvg, canvasRing1);
        // window.stillRingSvg.style.display = "none";
        
        canvasRing1.style.display = "block";
        canvasRing2.style.display = "block";
        canvasRing3.style.display = "block";
    } else if (prop === "poi") {
        console.log("prop popped:"+ prop);
        hidding(stillPoiSvg, canvasPoi1);
        
        // window.stillPoiSvg.style.display = "none";
        canvasPoi1.style.display = "block";
        canvasPoi2.style.display = "block";
        canvasPoi3.style.display = "block";
    } else if (prop === "staff") {
        console.log("prop popped:"+ prop);
        hidding(stillStaffSvg, canvasStaff);

        // window.stillPoiSvg.style.display = "none";
        canvasStaff.style.display = "block";
    }
};


// TODO animtation ripped form moving.js: make them work:

let angleMov = 0;
let angleStill = 0;

const centerX = 101.5;
const centerY = 443;

function drawClub(ctx, angle, rotation ,step) {
    if(step > 360){
       step = 0;
    }
    let X;
    let Y;
    if(step <= 240){
        X = 3*step/2;
        Y = 0;
    }else
    if(step <= 360){
        X = 180 + 180 * Math.cos(Math.PI*(step-240)/120);
        Y = 0 - 600 * Math.sin(Math.PI*(step-240)/120);
    }
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    const img = document.getElementById("img");
    ctx.save();
    ctx.translate((96+620+X)/2, (239+1200+Y+10)/2);
    ctx.rotate(Math.PI*(180+rotation)/180);
    ctx.beginPath(); 
    ctx.fillStyle = "rgb(231, 231, 250)";
    ctx.rect((86+620+X-96-620-X)/2,(113+1200+Y-239-1200-Y)/2, 20/2, 7/2);
	ctx.moveTo((90+620+X-96-620-X)/2, (120+1200+Y-239-1200-Y)/2);
	ctx.lineTo((90+620+X-96-620-X)/2, (230+1200+Y-239-1200-Y)/2);

	ctx.bezierCurveTo(
        (60 + 620+X-96-620-X) / 2, (290 + 1200+Y-239-1200-Y) / 2,
  (70 + 620+X-96-620-X) / 2, (350 + 1200+Y-239-1200-Y) / 2,
  (86 + 620+X-96-620-X) / 2, (365 + 1200+Y-239-1200-Y) / 2

    );
    ctx.lineTo((106 + 620+X-96-620-X) / 2, (365 + 1200+Y-239-1200-Y) / 2);

    ctx.bezierCurveTo(
        (122 + 620+X-96-620-X) / 2, (350 + 1200+Y-239-1200-Y) / 2,
  (132 + 620+X-96-620-X) / 2, (290 + 1200+Y-239-1200-Y) / 2,
  (102 + 620+X-96-620-X) / 2, (230 + 1200+Y-239-1200-Y) / 2
    );
    ctx.lineTo((102 + 620+X-96-620-X) / 2, (120 + 1200+Y-239-1200-Y) / 2);
    ctx.closePath();
    ctx.clip();
    
    // ctx.setTransform(1,0,0,1,0,0);
    // ctx.translate((centerX+620+X)/2, (centerY+1200+Y)/2);
    ctx.rotate(-Math.PI*(180+rotation)/180);
    // ctx.translate(-(centerX+620+X)/2, -(centerY+1200+Y)/2);		
    ctx.rotate(angle);
    // To  wait for the image to load: https://stackoverflow.com/questions/42515769/how-to-wait-for-loading-images-in-canvas
    if (img.complete) { //    ctx.translate((86+620+X-96-620-X)/2, (113+1200+Y-113-1200-Y)/2);
    
   ctx.drawImage(img, -331 / 2, (-527.5 )/ 2, 662 / 2, 655 / 2);
    
    }
    ctx.restore();

    // Increase angle for next frame
        angle += 0.075;

    if (angle > Math.PI * 2) {
        angle = 0;
        // counter = 0;
    }
    
    // Request next animation frame
    // ChatGPT November 7th, 2026, "How can I pass the variable ctx = canvas.getContext('2d') as a parameter of my draw function". Solve the issue of not being able to pass the variable ctx as a paramter, or getting it flagged as an infinite loop. I used it for the requestAnimationFrame
    requestAnimationFrame(() => drawClub(ctx, angle, rotation+3, step+1));
}
//pic size acutal = 662 × 655
function drawBall(ctx, angle, step) {//685, 1530
    //144 * 288 =  1000/144 * 3.47222222222
     //300 = 60 frames  = +5step
    if(step > 360){
       step = 0;
    }
    let X;
    let Y;
    if(step <= 240){
        X = 2.1*step;
        Y = 0;
    }else
    if(step <= 360){
        X = 252 + 252 * Math.cos(Math.PI*(step-240)/120);
        Y = 0 - 600 * Math.sin(Math.PI*(step-240)/120);
    }
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    const img = document.getElementById("img");
    ctx.save();
    ctx.beginPath();
    // To draw a circle https://www.w3schools.com/graphics/canvas_circles.asp
    ctx.arc((840+X)/2.4, (1730+Y)/2.4, 60/2.4, 0, 2 * Math.PI);
    // x = 85, y = 200. 720?765
    //+755
    // ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.setTransform(1,0,0,1,0,0);
    ctx.translate((centerX+755+X)/2.4, (centerY+1530+Y)/2.4);
    ctx.rotate(angle);
    ctx.translate(-(centerX+755+X)/2.4, -(centerY+1530+Y)/2.4);	
    
    if (img.complete) {
        ctx.drawImage(img, (755-230+X)/2.4, (1650+Y)/2.4, 662/2.4,655/2.4);
    }
    
    ctx.restore();
    //X += 1;
    step +=1;
    // Increase angle for next frame
    angle += 0.075;
    if (angle > Math.PI * 2) {
        angle = 0;
        // counter = 0;
    }
    // Request next animation frame
    requestAnimationFrame(() => drawBall(ctx, angle,step+1));
}

function drawRing(ctx, angle, step) {
     if(step > 360){
       step = 0;
    }
    let X;
    let Y;
    if(step <= 240){
        X = 2.1*step;
        Y = 0;
    }else
    if(step <= 360){
        X = 252 + 252 * Math.cos(Math.PI*(step-240)/120);
        Y = 0 - 600 * Math.sin(Math.PI*(step-240)/120);
    }
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    const img = document.getElementById("img");
    ctx.save();
    ctx.beginPath();
    // To draw a ring. https://www.youtube.com/watch?v=gLtKs3sTHso
    ctx.arc((840+X)/2.4, (1730+Y)/2.4, 85/2.4, 0, Math.PI * 2);
    ctx.arc((840+X)/2.4, (1730+Y)/2.4, 65/2.4, 0, Math.PI * 2);
    ctx.closePath(); 
    ctx.clip("evenodd");

    ctx.setTransform(1,0,0,1,0,0);
    ctx.translate((centerX+755+X)/2.4, (centerY+1530+Y)/2.4);

    ctx.rotate(angle);
    ctx.translate(-(centerX+755+X)/2.4, -(centerY+1530+Y)/2.4);


    if (img.complete) {
        ctx.drawImage(img, (755-230+X)/2.4, (1650+Y)/2.4, 662/2.4,655/2.4);
    }
    ctx.restore();
    // Increase angle for next frame
    angle += 0.075;
    if (angle > Math.PI * 2) {
        angle = 0;
        // counter = 0;
    }
    // Request next animation frame
    requestAnimationFrame(() => drawRing(ctx, angle,step+1));
}

function drawPoi(ctx, angle, rotation, step) {
     if(step > 360){
       step = 0;
    }
    let X;
    let Y;
    if(step <= 240){
        X = 2.1*step;
        Y = 0;
    }else
    if(step <= 360){
        X = 252 + 252 * Math.cos(Math.PI*(step-240)/120);
        Y = 0 - 1200 * Math.sin(Math.PI*(step-240)/120);
    }
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    
    const img = document.getElementById("img");
    ctx.save();

    ctx.translate(((85+X+755) / 2.4), ((100 + 395+Y+1530+1530)/2) / 2.4);
    ctx.rotate(Math.PI*(180+rotation)/180);

    ctx.beginPath();
    ctx.moveTo((0)/2.4, (100-50-395/2)/2.4);
    ctx.lineTo((0)/2.4, (350-50-395/2)/2.4);
    ctx.lineWidth = 5/2;
    ctx.strokeStyle = "grey";
    ctx.stroke();
    ctx.closePath();
    ctx.beginPath();
    ctx.arc((0)/2.4, (350-50-395/2)/2.4, (45)/2.4, 0, 2 * Math.PI);
    ctx.closePath();
    ctx.clip();

 
    ctx.translate(0, (350-50-395/2)/2.4);
    ctx.rotate(-Math.PI*(180+rotation)/180);
    ctx.rotate(angle);

    if (img.complete) {
        ctx.drawImage(img, (-662/2)/2.4, (-505/2)/2.4,662/2.4,655/2.4);
    }
    ctx.restore();
    // Increase angle for next frame
    angle += 0.075;
    if (angle > Math.PI * 2) {
        angle = 0;
        // counter = 0;
    }
    // Request next animation frame
    requestAnimationFrame(() => drawPoi(ctx, angle, rotation +3,step+1));
}

function drawStaff(ctx, angle,rotation ,step) {
     if(step > 360){
       step = 0;
    }
    let X;
    let Y;
    if(step <= 240){
        X = 2.1*step;
        Y = 0;
    }else
    if(step <= 360){
        X = 252 + 252 * Math.cos(Math.PI*(step-240)/120);
        Y = 0 - 600 * Math.sin(Math.PI*(step-240)/120);
    }
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    const img = document.getElementById("img");
    ctx.save();

    ctx.translate(((75+X+755)/2.4), ((390+Y+1530+1530)/2)/2.4);
    ctx.rotate(Math.PI*(180+rotation)/180);

    ctx.beginPath();
    ctx.arc(75/2.4, 70/2.4, 25/2.4, 0, 2 * Math.PI);
    ctx.rect(70/2.4, 95/2.4, 10/2.4, 200);
    ctx.arc(75/2.4, 320/2.4, 25/2.4, 0, 2 * Math.PI);
    ctx.closePath();
    ctx.clip();

    
    ctx.rotate(-Math.PI*(180+rotation)/180);


    ctx.rotate(angle);
    	

    if (img.complete) {
        ctx.drawImage(img, (-662/2)/2.4, (-505/2)/2.4,662/2.4,655/2.4);
    }
    ctx.restore();
    // Increase angle for next frame
    angle += 0.075;
    if (angle > Math.PI * 2) {
        angle = 0;
        // counter = 0;
    }
    // Request next animation frame
    requestAnimationFrame(() => drawStaff(ctx, angle, rotation+3, step+1));
}

// Start animation



document.addEventListener("DOMContentLoaded", function(){
    document.getElementById("options").value = document.getElementById("effect").value;
    setcolor();
  
    applyeffect();
    
  

    drawClub(ctxStill1, angleStill, 0,0);
    drawClub(ctxStill2, angleStill, 0,120);
    drawClub(ctxStill3, angleStill, 0,240);
    drawBall(ctxBall1, angleStill,0);
    drawBall(ctxBall2, angleStill,120);
    drawBall(ctxBall3, angleStill,240);
    drawRing(ctxRing1, angleStill,0);
    drawRing(ctxRing2, angleStill,120);
    drawRing(ctxRing3, angleStill,240);


        
    drawPoi(ctxPoi1, angleStill,0,0);
     drawPoi(ctxPoi2, angleStill,0,120);
      drawPoi(ctxPoi3, angleStill,0,240);

    drawStaff(ctxStaff1, angleStill,0,0);
    drawStaff(ctxStaff2, angleStill,0,120);
    drawStaff(ctxStaff3, angleStill,0,240);

});