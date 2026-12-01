const typeElems = document.getElementById('productType');
const colorElems = document.getElementById('productColor');
const bodyColorElems = document.getElementById('bodyColor');
const brightness = document.getElementById("hbright");
const saturation = document.getElementById("hsat");
const effect = document.getElementById("heffect");
const optionsJsonElem = document.getElementById("optionsJson");

document.getElementById("savingform2d").addEventListener('submit', function(evt) {
    Event.preventDefault();
    evt.preventDefault();
    event.preventDefault();

    const type = document.getElementById('productType').value;

    typeElems.value = type;
   
    // productColor / bodyColor are the two main colors shown in My Products, per product type
    if (type === 'ball') {
        colorElems.value = document.getElementById('ballColor').value;
        bodyColorElems.value = document.getElementById('bodyColor').value;
        // bodycolor elems will auto update for consistency.
    } else if (type === 'ring') {
        colorElems.value = document.getElementById('ringColor').value;
        bodyColorElems.value = document.getElementById('ringColor').value;
    } else if (type === 'poi') {
        colorElems.value = document.getElementById('poiHeadColor').value;
        bodyColorElems.value = document.getElementById('poiTetherColor').value;
    } else if (type === 'staff') {
        colorElems.value = document.getElementById('knob1Color').value;
        bodyColorElems.value = document.getElementById('staffColor').value;
    } else {
        colorElems.value = document.getElementById('productColor').value;
        bodyColorElems.value = document.getElementById('bodyColor').value;
    }

    brightness.value = document.getElementById('brightnessRange').value;
    saturation.value = document.getElementById('saturationRange').value;
    effect.value = document.getElementById('effectSelect').value;

    // Everything else (staff knobs, poi colors, ball color...) goes into optionsJson
    if (optionsJsonElem && window.JesterStateBridge) {
        optionsJsonElem.value = JSON.stringify(window.JesterStateBridge.collect3DDesignOptions());
    }
});