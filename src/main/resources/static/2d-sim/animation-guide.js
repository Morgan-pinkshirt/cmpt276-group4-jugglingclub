const animationButton = document.getElementById('animationGuideButton');

function colorOf(id, fallback) {
    const element = document.getElementById(id);
    if (!element) {
        return fallback;
    }
    const context = document.createElement('canvas').getContext('2d');
    context.fillStyle = fallback;
    context.fillStyle = getComputedStyle(element).fill;
    return context.fillStyle;
}

if (animationButton) {
    animationButton.addEventListener('click', function () {
        const productType =
            document.getElementById('prop-options').value;
        const staffShape =
            document.getElementById('staff-option').value;
        let suffix = 'b';
        if (staffShape === 'cylinder') {
            suffix = 'c';
        }
        let bodyId = productType + '-color';
        let handleId = 'clubHandle';
        if (productType === 'club') {
            bodyId = 'clubBody';
        } else if (productType === 'staff') {
            bodyId = 'staff-top_' + suffix;
            handleId = 'staff-handle_' + suffix;
        }
        const effect = document.getElementById('options').value;
        const canvasIds = [
            'canvas_still',
            'canvas_ball',
            'canvas_ring',
            'canvas_poi',
            'canvas_staff_ball',
            'canvas_staff_cylinder'
        ];
        const effectVisible = canvasIds.some(function (id) {
            const canvas = document.getElementById(id);
            return canvas &&
                getComputedStyle(canvas).display !== 'none';
        });

        let selectedEffect = 'none';
        if (effectVisible) {
            selectedEffect = effect;
        }

        const selection = {
            productType: productType,
            bodyColor: colorOf(bodyId, '#808080'),
            productColor: colorOf(handleId, '#ffffff'),
            effect: selectedEffect
        };
        try {
            sessionStorage.setItem(
                'animationGuideSelection',
                JSON.stringify(selection)
            );
        } catch (error) {
            console.warn('Could not transfer animation preview:', error);
        }
    });
}
