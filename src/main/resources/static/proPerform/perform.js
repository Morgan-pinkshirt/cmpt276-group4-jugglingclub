// Perform: 1 to 5 tools follow a path in 3D space, each with a glowing trail, self motion, direction and speed
// Uses the globals scene and currentMesh (declared in page.js), and window.PerformPaths (path.js)
// Tool 1 is currentMesh itself; tools 2..5 are clones that share its geometry and materials,
// so colors and effects applied to currentMesh show on every tool.
(function () {
    const TAU = Math.PI * 2;
    const MAX_TOOLS = 5;

    const DEFAULTS = {
        enabled: false,
        count: 1,            // number of tools on the path, 1..5, spaced evenly
        path: 'flower',      // a key of window.PerformPaths (path.js)
        radius: 1.8,         // size of the path
        throwHeight: 1.5,    // "a" of the cascade y = -a x² + 4a (top of the throw = 4a)
        centerY: 0.4,        // height of the path center
        speed: 1.0,          // turns per second
        direction: 1,        // 1 = forward, -1 = reverse
        motion: 'radial',    // radial = points out from the hand, spin = spins in place, fixed = stays upright
        spinSpeed: 2.0,      // turns per second, used when motion = 'spin'
        trail: true,
        trailSeconds: 0.5,   // trail length: from (now - trailSeconds) to now
        trailWidth: 0.25,
        trailMode: 'auto',   // auto = follows the product (effect colors, or body color), custom = trailColor
        trailColor: '#66ccff',
        scale: 0.35          // shrink the product so the whole path fits on screen
    };

    // Extra size per product type, on top of opts.scale.
    // The ball is shrunk to the size of the poi head: poi head radius 0.45, ball radius 1.2
    const TYPE_SCALE = {
        ballPart: 0.45 / 1.2
    };

    // In Perform these props show only one part (the poi is shown as a ball: no tether, no handle)
    const SHOW_ONLY_PART = {
        poiGroup: 'poiHeadPart'
    };

    function setPartsVisibility(obj, onlyPart) {
        obj.children.forEach((child) => {
            child.visible = !onlyPart || child.name === onlyPart;
        });
    }

    let opts = { ...DEFAULTS };
    let phase = 0;           // accumulated angle; never use time * speed, or changing speed makes the product jump
    let spinAngle = 0;
    let lastTime = null;
    let timeScale = 1;       // playback speed (0.25x .. 2x), set by the page

    const pos = new THREE.Vector3();
    const anchor = new THREE.Vector3();
    const dir = new THREE.Vector3();
    const tmp = new THREE.Vector3();
    const tmpAnchor = new THREE.Vector3();
    const UP = new THREE.Vector3(0, 1, 0);
    const toHand = new THREE.Vector3();
    const anchorOffset = new THREE.Vector3();
    const AXIS_Z = new THREE.Vector3(0, 0, 1);

    function toolCount() {
        const n = Math.round(Number(opts.count) || 1);
        return Math.max(1, Math.min(MAX_TOOLS, n));
    }

    // ---------- Path: Cartesian equations from path.js (window.PerformPaths) ----------
    function getPath() {
        const lib = window.PerformPaths || {};
        return lib[opts.path] || lib.circle;
    }

    function getPeriod() {
        return getPath()?.period || TAU;
    }

    function samplePath(t, out, hand) {
        const p = getPath();
        const R = opts.radius;
        if (!p) {
            out.set(R * Math.cos(t), R * Math.sin(t), 0);
            hand.set(0, 0, 0);
        } else {
            out.set(p.x(t, R, opts), p.y(t, R, opts), p.z ? p.z(t, R, opts) : 0);
            const h = p.hand ? p.hand(t, R, opts) : null;
            hand.set(h ? h.x : 0, h ? h.y : 0, h ? h.z || 0 : 0);
        }
        out.y += opts.centerY;
        hand.y += opts.centerY;
    }

    // ---------- Extra tools: clones of currentMesh ----------
    const clones = [];
    let cloneMaster = null;

    function removeClones() {
        clones.forEach((c) => {
            if (typeof scene !== 'undefined' && scene) scene.remove(c);
        });
        clones.length = 0;
        cloneMaster = null;
    }

    // Give the clone the same materials as the master (effects swap materials on currentMesh)
    function copyMaterials(src, dst) {
        if (src.isMesh && dst.isMesh) dst.material = src.material;
        const n = Math.min(src.children.length, dst.children.length);
        for (let i = 0; i < n; i++) copyMaterials(src.children[i], dst.children[i]);
    }

    function syncClones() {
        // currentMesh was rebuilt (new moment / new product type): drop the old clones
        if (cloneMaster !== currentMesh) removeClones();
        cloneMaster = currentMesh;

        const want = toolCount() - 1;
        while (clones.length < want) {
            const c = currentMesh.clone();
            scene.add(c);
            clones.push(c);
        }
        while (clones.length > want) scene.remove(clones.pop());

        clones.forEach((c) => copyMaterials(currentMesh, c));
    }

    // ---------- Trails: one ribbon per tool, fading toward the tail ----------
    const MAX_SAMPLES = 240;
    const trails = []; // { mesh, geo, history: [{ x, y, z, time, r, g, b }] newest first }
    const trailColor = new THREE.Color();
    const sampleColor = new THREE.Color();
    let trailColorSource = null; // fn(outColor) -> true if it wrote a color (set by the page)

    function getTrail(i) {
        if (trails[i]) return trails[i];
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(MAX_SAMPLES * 2 * 3), 3));
        geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(MAX_SAMPLES * 2 * 3), 3));
        const idx = [];
        for (let k = 0; k < MAX_SAMPLES - 1; k++) {
            const a = k * 2;
            idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        }
        geo.setIndex(idx);
        const mesh = new THREE.Mesh(
            geo,
            new THREE.MeshBasicMaterial({
                vertexColors: true,
                transparent: true,
                blending: THREE.AdditiveBlending, // fading to black = fading out
                depthWrite: false,
                side: THREE.DoubleSide
            })
        );
        mesh.frustumCulled = false;
        mesh.visible = false;
        scene.add(mesh);
        trails[i] = { mesh, geo, history: [] };
        return trails[i];
    }

    // Each trail point keeps the color the product had at that moment,
    // so an animated effect leaves a multi-colored trail like a real LED prop
    function currentTrailColor() {
        if (opts.trailMode === 'auto' && trailColorSource && trailColorSource(sampleColor)) {
            return sampleColor;
        }
        return trailColor.set(opts.trailColor);
    }

    function recordTrail(trail, point, time, c) {
        const h = trail.history;
        h.unshift({ x: point.x, y: point.y, z: point.z, time, r: c.r, g: c.g, b: c.b });
        while (h.length > MAX_SAMPLES || (h.length > 2 && time - h[h.length - 1].time > opts.trailSeconds)) {
            h.pop();
        }
    }

    function updateTrailMesh(trail) {
        const h = trail.history;
        const n = h.length;
        trail.mesh.visible = opts.trail && n >= 2;
        if (!trail.mesh.visible) return;

        const P = trail.geo.attributes.position.array;
        const C = trail.geo.attributes.color.array;

        for (let i = 0; i < n; i++) {
            const prev = h[Math.max(0, i - 1)];
            const next = h[Math.min(n - 1, i + 1)];
            // Tangent in the XY plane, normal perpendicular to it
            let tx = prev.x - next.x;
            let ty = prev.y - next.y;
            const len = Math.hypot(tx, ty) || 1;
            tx /= len;
            ty /= len;

            const k = n > 1 ? i / (n - 1) : 0; // 0 = head, 1 = tail
            const w = opts.trailWidth * (1 - k);
            const fade = Math.pow(1 - k, 1.5);
            const p = h[i];

            P.set([p.x - ty * w, p.y + tx * w, p.z, p.x + ty * w, p.y - tx * w, p.z], i * 6);
            C.set([
                p.r * fade, p.g * fade, p.b * fade,
                p.r * fade, p.g * fade, p.b * fade
            ], i * 6);
        }

        trail.geo.setDrawRange(0, (n - 1) * 6);
        trail.geo.attributes.position.needsUpdate = true;
        trail.geo.attributes.color.needsUpdate = true;
    }

    function clearTrail(trail) {
        trail.history.length = 0;
        trail.mesh.visible = false;
    }

    function clearTrails() {
        trails.forEach(clearTrail);
    }

    // ---------- Place one tool on the path ----------
    function placeTool(obj, t, dt) {
        samplePath(t, pos, anchor);

        // Direction from the hand to the product; fall back to the tangent when they overlap
        dir.subVectors(pos, anchor);
        if (dir.lengthSq() < 1e-6) {
            samplePath(t + 0.01 * opts.direction, tmp, tmpAnchor);
            dir.subVectors(tmp, pos);
        }
        if (dir.lengthSq() < 1e-12) dir.copy(UP);
        dir.normalize();

        const scale = opts.scale * (TYPE_SCALE[obj.name] || 1);
        obj.scale.setScalar(scale);
        if (SHOW_ONLY_PART[obj.name]) setPartsVisibility(obj, SHOW_ONLY_PART[obj.name]);

        if (opts.motion === 'spin') {
            obj.quaternion.setFromAxisAngle(AXIS_Z, spinAngle);
        } else if (opts.motion === 'radial') {
            // Poi: the tether (+Y) points back to the hand; other props point away from it
            if (obj.userData?.performPointsToHand) {
                toHand.copy(dir).negate();
                obj.quaternion.setFromUnitVectors(UP, toHand);
            } else {
                obj.quaternion.setFromUnitVectors(UP, dir);
            }
        } else {
            obj.quaternion.identity();
        }

        // Put the prop's anchor (the poi head) on the path instead of its center
        obj.position.copy(pos);
        const anchorY = obj.userData?.performAnchorY || 0;
        if (anchorY) {
            anchorOffset.set(0, anchorY * scale, 0).applyQuaternion(obj.quaternion);
            obj.position.sub(anchorOffset);
        }
        return pos;
    }

    // ---------- Main update, called every frame from animate() ----------
    function update(nowMs) {
        if (!opts.enabled || typeof currentMesh === 'undefined' || !currentMesh) return false;
        if (typeof scene === 'undefined' || !scene) return false;

        const t = nowMs / 1000;
        const dt = (lastTime === null ? 0 : Math.min(0.1, t - lastTime)) * timeScale;
        lastTime = t;

        // Direction and speed only change how fast the phase grows, so there is no jump
        phase += dt * opts.speed * opts.direction * TAU;
        if (opts.motion === 'spin') spinAngle += dt * opts.spinSpeed * opts.direction * TAU;

        syncClones();
        const tools = [currentMesh, ...clones];
        const period = getPeriod();
        const color = currentTrailColor();

        tools.forEach((obj, i) => {
            // Spread the tools evenly along one loop of the path
            const p = placeTool(obj, phase + (i * period) / tools.length, dt);
            const trail = getTrail(i);
            recordTrail(trail, p, t, color);
            updateTrailMesh(trail);
        });

        // Trails of tools that were removed
        for (let i = tools.length; i < trails.length; i++) clearTrail(trails[i]);
        return true;
    }

    function resetProductPose() {
        if (typeof currentMesh === 'undefined' || !currentMesh) return;
        setPartsVisibility(currentMesh, null); // show the tether / handle again
        currentMesh.position.set(0, 0, 0);
        currentMesh.scale.setScalar(1);
        const restZ = currentMesh.userData?.restRotZ;
        currentMesh.rotation.set(0, 0, restZ !== undefined ? restZ : currentMesh.isGroup ? Math.PI / 6 : 0);
    }

    function setOptions(next) {
        if (!next || typeof next !== 'object') return;
        const prevPath = opts.path;
        const prevCount = toolCount();
        const wasEnabled = opts.enabled;
        opts = { ...opts, ...next };
        opts.direction = Number(opts.direction) < 0 ? -1 : 1;
        opts.count = toolCount();

        // A new path or a new number of tools moves every tool: drop the old trails
        if (opts.path !== prevPath || opts.count !== prevCount) clearTrails();
        if (wasEnabled && !opts.enabled) {
            clearTrails();
            removeClones();
            resetProductPose();
            lastTime = null;
        }
        if (!wasEnabled && opts.enabled) lastTime = null;
    }

    // Points along one full loop of the current path (for drawing a guide line)
    function samplePoints(count = 360) {
        const pts = [];
        const p = new THREE.Vector3();
        const h = new THREE.Vector3();
        const period = getPeriod();
        for (let i = 0; i < count; i++) {
            samplePath((i / count) * period, p, h);
            pts.push(p.clone());
        }
        return pts;
    }

    window.Perform = {
        update,
        samplePoints,
        setOptions,
        getOptions: () => ({ ...opts }),
        isActive: () => Boolean(opts.enabled),
        reverse: () => setOptions({ direction: -opts.direction }),
        setTimeScale: (s) => { timeScale = Number(s) > 0 ? Number(s) : 1; },
        setTrailColorSource: (fn) => { trailColorSource = typeof fn === 'function' ? fn : null; },
        MAX_TOOLS,
        DEFAULTS
    };
})();