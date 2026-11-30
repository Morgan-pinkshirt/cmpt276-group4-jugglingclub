// Perform page: plays the music + moments made in synchro, and runs the product along a path in 3D
// These globals are shared with shader.js / createProduct.js / perform.js, which expect these names
let scene, camera, renderer, currentMesh;
let originalHandleHex = '#ff5733';
let originalBodyHex = '#ffffff';
let originalBallColorHex = '#ff5733';
let effectSpeed = -0.005;

(function () {
    const DRAFT_KEY = 'synchroMomentsDraft';
    const SETTINGS_KEY = 'performSettings';
    const RATE_KEY = 'performPlaybackRate';
    const SEEK_STEP = 5; // seconds for rewind / forward
    const RETURNING_KEY = 'synchroReturningFrom3D';
    const PLAY_SRC = './proDemo/editorImg/playbutton.jpg';
    const STOP_SRC = './proDemo/editorImg/stopbutton.jpg';

    const MOMENT_DEFAULTS = {
        productType: 'club',
        productColor: '#ff5733',
        handleColor: '#ff5733',
        bodyColor: '#ffffff',
        ballColor: '#ff5733',
        brightness: 1.0,
        saturation: 1.0,
        knobType: 'ball',
        colorKnob1: '#222222',
        colorKnob2: '#222222',
        colorStaff: '#cccccc',
        poiHeadColor: '#ff5733',
        poiTetherColor: '#cccccc',
        ringColor: '#ff5733',
        effect: 'none'
    };

    const $ = (id) => document.getElementById(id);
    const ui = {
        stage: $('performStage'),
        modeEdit: $('btnModeEdit'),
        momentLabel: $('pfMomentLabel'),
        enabled: $('pfEnabled'),
        count: $('pfCount'),
        countVal: $('pfCountVal'),
        countMinus: $('pfCountMinus'),
        countPlus: $('pfCountPlus'),
        path: $('pfPath'),
        radius: $('pfRadius'),
        radiusVal: $('pfRadiusVal'),
        throwHeightRow: $('pfThrowHeightRow'),
        throwHeight: $('pfThrowHeight'),
        throwHeightVal: $('pfThrowHeightVal'),
        guide: $('pfGuide'),
        directionLabel: $('pfDirectionLabel'),
        reverse: $('pfReverse'),
        speed: $('pfSpeed'),
        speedVal: $('pfSpeedVal'),
        autoReverse: $('pfAutoReverse'),
        motion: $('pfMotion'),
        spin: $('pfSpin'),
        spinVal: $('pfSpinVal'),
        trail: $('pfTrail'),
        trailLen: $('pfTrailLen'),
        trailLenVal: $('pfTrailLenVal'),
        trailWidth: $('pfTrailWidth'),
        trailWidthVal: $('pfTrailWidthVal'),
        trailMode: $('pfTrailMode'),
        trailColor: $('pfTrailColor'),
        reset: $('pfReset'),
        play: $('pfPlay'),
        rewind: $('pfRewind'),
        forward: $('pfForward'),
        rateGroup: $('pfRateGroup'),
        playImg: $('pfPlayImg'),
        time: $('pfTime'),
        timeline: $('pfTimeline'),
        shadeLeft: $('pfRangeShadeLeft'),
        shadeRight: $('pfRangeShadeRight'),
        momentsBox: $('pfMoments'),
        playhead: $('pfPlayhead'),
        trackName: $('pfTrackName')
    };

    const audio = new Audio();
    let moments = [];
    let duration = 0;
    let musicStart = 0;
    let musicEnd = 0;
    let playing = false;
    let activeMomentId = null;
    let guideLine = null;
    let autoReverseTimer = 0;
    let lastFrame = performance.now();
    let playRate = 1;

    // ---------- Helpers ----------
    function fmtClock(s) {
        if (!Number.isFinite(s) || s < 0) s = 0;
        const m = Math.floor(s / 60);
        const r = s % 60;
        return `${String(m).padStart(2, '0')}:${r.toFixed(1).padStart(4, '0')}`;
    }

    function normalizeFactor(val) {
        const num = Number(val);
        if (!Number.isFinite(num)) return 1;
        return num > 2 ? num / 100 : num;
    }

    function readJson(key) {
        try {
            const raw = sessionStorage.getItem(key);
            return raw ? JSON.parse(raw) : null;
        } catch (err) {
            console.error(`Failed to read ${key}:`, err);
            return null;
        }
    }

    // ---------- Effect textures: cached by name, so switching moments never waits or shows the wrong one ----------
    const textureCache = new Map();
    const pendingLoads = new Map();
    const effectPixels = new Map(); // effect name -> { data, w, h } to read colors for the trail

    function cachePixels(name, image) {
        try {
            const w = image.naturalWidth || image.width;
            const h = image.naturalHeight || image.height;
            if (!w || !h) return;
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(image, 0, 0);
            effectPixels.set(name, { data: ctx.getImageData(0, 0, w, h).data, w, h });
        } catch (err) {
            console.warn(`Cannot read colors of effect ${name}:`, err);
        }
    }

    function loadEffect(name) {
        if (!name || name === 'none') return Promise.resolve(null);
        if (textureCache.has(name)) return Promise.resolve(textureCache.get(name));
        if (pendingLoads.has(name)) return pendingLoads.get(name);

        const promise = new Promise((resolve) => {
            textureLoader.load(
                `/2d-sim/img/${name}.png`,
                (tex) => {
                    tex.wrapS = THREE.RepeatWrapping;
                    tex.wrapT = THREE.RepeatWrapping;
                    textureCache.set(name, tex);
                    cachePixels(name, tex.image);
                    pendingLoads.delete(name);
                    resolve(tex);
                },
                undefined,
                (err) => {
                    console.warn(`Invalid effect texture: ${name}`, err);
                    pendingLoads.delete(name);
                    resolve(null);
                }
            );
        });
        pendingLoads.set(name, promise);
        return promise;
    }

    // ---------- Apply one moment's design (product, colors, effect) ----------
    function setVal(id, value) {
        const el = $(id);
        if (el && value !== undefined && value !== null && value !== '') el.value = value;
    }

    function applyMomentDesign(options) {
        const o = { ...MOMENT_DEFAULTS, ...(options && typeof options === 'object' ? options : {}) };

        setVal('productType', o.productType);
        setVal('productColor', o.handleColor || o.productColor);
        setVal('bodyColor', o.bodyColor);
        setVal('ballColor', o.ballColor || o.productColor);
        setVal('knobType', o.knobType);
        setVal('knob1Color', o.colorKnob1);
        setVal('knob2Color', o.colorKnob2);
        setVal('staffColor', o.colorStaff);
        setVal('poiHeadColor', o.poiHeadColor);
        setVal('poiTetherColor', o.poiTetherColor);
        setVal('ringColor', o.ringColor);
        setVal('brightnessRange', normalizeFactor(o.brightness));
        setVal('saturationRange', normalizeFactor(o.saturation));

        const effectName = o.effect || 'none';
        setVal('effectSelect', effectName);
        selectedEffectName = effectName;
        currentEffectTexture = effectName === 'none' ? null : textureCache.get(effectName) || null;

        updateProduct(); // rebuilds the mesh and applies colors or the effect
        window.Perform?.update(performance.now()); // put the new mesh on the path right away

        if (effectName !== 'none' && !currentEffectTexture) {
            loadEffect(effectName).then((tex) => {
                if (tex && selectedEffectName === effectName) {
                    currentEffectTexture = tex;
                    applyEffectTexture();
                }
            });
        }
    }

    // ---------- Trail color: what the product shows right now ----------
    // Same polar mapping as shader.js: pngUV = 0.5 + r * (cos θ, sin θ), θ = effectAngle.
    // r = 0.37 is the club body area (r goes from 0.18 at the bottom to 0.45 at the top).
    const TRAIL_SAMPLE_R = 0.37;

    function effectColorNow(out) {
        const px = effectPixels.get(selectedEffectName);
        if (!px) return false;
        const u = 0.5 + TRAIL_SAMPLE_R * Math.cos(effectAngle);
        const v = 0.5 + TRAIL_SAMPLE_R * Math.sin(effectAngle);
        const x = Math.min(px.w - 1, Math.max(0, Math.round(u * (px.w - 1))));
        const y = Math.min(px.h - 1, Math.max(0, Math.round((1 - v) * (px.h - 1)))); // textures are flipped in Y
        const i = (y * px.w + x) * 4;
        out.setRGB(px.data[i] / 255, px.data[i + 1] / 255, px.data[i + 2] / 255);
        return true;
    }

    function baseColorNow(out) {
        const type = $('productType').value;
        const hex = type === 'ball' ? $('ballColor').value
            : type === 'poi' ? $('poiHeadColor').value
            : type === 'ring' ? $('ringColor').value
            : type === 'staff' ? $('staffColor').value
            : $('bodyColor').value; // club: body color
        out.set(hex || '#ffffff');
        return true;
    }

    function trailColorSource(out) {
        // While an effect image is still loading, use the base color
        if (selectedEffectName !== 'none' && effectColorNow(out)) return true;
        return baseColorNow(out);
    }

    // ---------- 3D scene ----------
    function initScene() {
        scene = new THREE.Scene();
        const w = Math.max(1, ui.stage.clientWidth);
        const h = Math.max(1, ui.stage.clientHeight);

        camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 100);
        camera.position.set(0, 0.4, 6.2);
        camera.lookAt(0, 0.4, 0);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(w, h);
        ui.stage.appendChild(renderer.domElement);

        scene.add(new THREE.AmbientLight(0xffffff, 0.75));
        const key = new THREE.DirectionalLight(0xffffff, 0.9);
        key.position.set(3, 5, 5);
        scene.add(key);

        new ResizeObserver(onResize).observe(ui.stage);
    }

    function onResize() {
        if (!renderer) return;
        const w = Math.max(1, ui.stage.clientWidth);
        const h = Math.max(1, ui.stage.clientHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    }

    // Thin line showing the whole path, like the guide circles in Poi Mirror
    function rebuildGuide() {
        if (guideLine) {
            scene.remove(guideLine);
            guideLine.geometry.dispose();
            guideLine.material.dispose();
            guideLine = null;
        }
        if (!ui.guide.checked || !window.Perform?.isActive()) return;

        const geo = new THREE.BufferGeometry().setFromPoints(window.Perform.samplePoints(360));
        guideLine = new THREE.LineLoop(
            geo,
            new THREE.LineBasicMaterial({ color: 0x6aa8ff, transparent: true, opacity: 0.35 })
        );
        scene.add(guideLine);
    }

    function animate(now) {
        requestAnimationFrame(animate);
        const dt = Math.min(0.1, (now - lastFrame) / 1000);
        lastFrame = now;

        if (currentMesh) {
            const performing = window.Perform?.update(now);
            if (!performing) currentMesh.rotation.y += 0.01;

            if (selectedEffectName !== 'none') {
                effectAngle += effectSpeed * playRate;
                currentMesh.traverse((child) => {
                    if (child.isMesh && child.material?.uniforms?.uAngle) {
                        child.material.uniforms.uAngle.value = effectAngle;
                    }
                });
            }
        }

        // Direction: reverse by itself every N seconds
        const every = Number(ui.autoReverse.value);
        if (every > 0 && window.Perform?.isActive()) {
            autoReverseTimer += dt * playRate;
            if (autoReverseTimer >= every) {
                autoReverseTimer = 0;
                window.Perform.reverse();
                syncDirectionLabel();
            }
        }

        if (playing) tickPlayback();
        renderer.render(scene, camera);
    }

    // ---------- Perform settings panel ----------
    function syncLabels() {
        ui.countVal.textContent = String(ui.count.value);
        ui.radiusVal.textContent = Number(ui.radius.value).toFixed(2);
        const a = Number(ui.throwHeight.value);
        ui.throwHeightVal.textContent = `${a.toFixed(2)} (top = ${(4 * a).toFixed(1)})`;
        ui.throwHeightRow.hidden = !window.PerformPaths?.[ui.path.value]?.usesHeight;
        ui.speedVal.textContent = `${Number(ui.speed.value).toFixed(2)} turns/s`;
        ui.spinVal.textContent = `${Number(ui.spin.value).toFixed(1)} turns/s`;
        ui.trailLenVal.textContent = `${Number(ui.trailLen.value).toFixed(2)} s`;
        ui.trailWidthVal.textContent = Number(ui.trailWidth.value).toFixed(2);
        ui.spin.disabled = ui.motion.value !== 'spin';
        ui.trailColor.disabled = ui.trailMode.value !== 'custom';
    }

    function syncDirectionLabel() {
        const dir = window.Perform.getOptions().direction;
        ui.directionLabel.textContent = dir < 0 ? 'Reverse' : 'Forward';
    }

    function settingsToUI(o) {
        ui.enabled.checked = Boolean(o.enabled);
        ui.count.value = o.count || 1;
        ui.path.value = o.path;
        ui.radius.value = o.radius;
        ui.throwHeight.value = o.throwHeight ?? 1.5;
        ui.speed.value = o.speed;
        ui.motion.value = o.motion;
        ui.spin.value = o.spinSpeed;
        ui.trail.checked = Boolean(o.trail);
        ui.trailLen.value = o.trailSeconds;
        ui.trailWidth.value = o.trailWidth;
        ui.trailMode.value = o.trailMode || 'auto';
        ui.trailColor.value = o.trailColor;
        if (o.guide !== undefined) ui.guide.checked = Boolean(o.guide);
        if (o.autoReverse !== undefined) ui.autoReverse.value = String(o.autoReverse);
        syncLabels();
        syncDirectionLabel();
    }

    function saveSettings() {
        try {
            sessionStorage.setItem(
                SETTINGS_KEY,
                JSON.stringify({
                    ...window.Perform.getOptions(),
                    guide: ui.guide.checked,
                    autoReverse: ui.autoReverse.value
                })
            );
        } catch (err) {
            console.error('Failed to save perform settings:', err);
        }
    }

    function uiToSettings() {
        window.Perform.setOptions({
            enabled: ui.enabled.checked,
            count: Number(ui.count.value),
            path: ui.path.value,
            radius: Number(ui.radius.value),
            throwHeight: Number(ui.throwHeight.value),
            speed: Number(ui.speed.value),
            motion: ui.motion.value,
            spinSpeed: Number(ui.spin.value),
            trail: ui.trail.checked,
            trailSeconds: Number(ui.trailLen.value),
            trailWidth: Number(ui.trailWidth.value),
            trailMode: ui.trailMode.value,
            trailColor: ui.trailColor.value
        });
        autoReverseTimer = 0;
        syncLabels();
        rebuildGuide();
        saveSettings();
    }

    function bindPanel() {
        // Number of tools: + / − wrap around (5 + 1 -> 1, 1 − 1 -> 5)
        function stepCount(delta) {
            const min = 1;
            const max = window.Perform.MAX_TOOLS || 5;
            let n = Number(ui.count.value) + delta;
            if (n > max) n = min;
            if (n < min) n = max;
            ui.count.value = n;
            uiToSettings();
        }
        ui.countMinus.addEventListener('click', () => stepCount(-1));
        ui.countPlus.addEventListener('click', () => stepCount(1));

        [ui.enabled, ui.path, ui.radius, ui.throwHeight, ui.guide, ui.speed, ui.autoReverse, ui.motion, ui.spin,
            ui.trail, ui.trailLen, ui.trailWidth, ui.trailMode, ui.trailColor].forEach((el) => {
            el.addEventListener('input', uiToSettings);
            el.addEventListener('change', uiToSettings);
        });

        ui.reverse.addEventListener('click', () => {
            window.Perform.reverse();
            autoReverseTimer = 0;
            syncDirectionLabel();
            saveSettings();
        });

        ui.reset.addEventListener('click', () => {
            window.Perform.setOptions({ ...window.Perform.DEFAULTS, enabled: true });
            settingsToUI({ ...window.Perform.getOptions(), guide: true, autoReverse: 0 });
            rebuildGuide();
            saveSettings();
        });
    }

    // ---------- Music + moments playback ----------
    function setPlayUI(isPlaying) {
        ui.play.classList.toggle('is-playing', isPlaying);
        ui.play.classList.toggle('is-stopped', !isPlaying);
        ui.play.title = isPlaying ? 'Pause' : 'Play';
        ui.playImg.src = isPlaying ? STOP_SRC : PLAY_SRC;
    }

    function pct(sec) {
        return duration > 0 ? `${Math.max(0, Math.min(100, (sec / duration) * 100))}%` : '0%';
    }

    function renderTimeline() {
        ui.shadeLeft.style.width = pct(musicStart);
        ui.shadeRight.style.width = duration > 0 ? pct(duration - musicEnd) : '0%';
        ui.momentsBox.innerHTML = '';
        moments.forEach((m) => {
            const el = document.createElement('div');
            el.className = 'pf-moment';
            el.dataset.id = m.id;
            el.style.left = pct(m.start);
            el.style.width = pct(m.end - m.start);
            el.textContent = m.title;
            ui.momentsBox.appendChild(el);
        });
    }

    function updateTimeUI(t) {
        ui.time.textContent = `${fmtClock(t)} / ${fmtClock(musicEnd)}`;
        ui.playhead.style.left = pct(t);
    }

    function checkMoment(t) {
        const m = moments.find((item) => t >= item.start && t <= item.end) || null;
        if (m && m.id !== activeMomentId) {
            activeMomentId = m.id;
            applyMomentDesign(m.options);
            ui.momentLabel.textContent = m.title;
        } else if (!m && activeMomentId !== null) {
            activeMomentId = null; // keep the last design between moments
            ui.momentLabel.textContent = 'None';
        }
        ui.momentsBox.querySelectorAll('.pf-moment').forEach((el) => {
            el.classList.toggle('is-active', el.dataset.id === activeMomentId);
        });
    }

    function tickPlayback() {
        const t = audio.currentTime;
        if (t >= musicEnd) {
            stopPlayback();
            return;
        }
        updateTimeUI(t);
        checkMoment(t);
    }

    function startPlayback() {
        if (!audio.src) return;
        if (audio.currentTime < musicStart || audio.currentTime >= musicEnd) {
            audio.currentTime = musicStart;
        }
        audio.play()
            .then(() => {
                playing = true;
                setPlayUI(true);
            })
            .catch((err) => console.error('Play failed:', err));
    }

    // Pause: stays at the current time, Play continues from here
    function pausePlayback() {
        audio.pause();
        playing = false;
        setPlayUI(false);
        updateTimeUI(audio.currentTime);
    }

    // Stop: used at the end of the song, goes back to the start
    function stopPlayback() {
        audio.pause();
        playing = false;
        audio.currentTime = musicStart;
        setPlayUI(false);
        updateTimeUI(musicStart);
        checkMoment(musicStart);
    }

    // Rewind / forward by a number of seconds, playing or paused
    function seekBy(sec) {
        if (!duration) return;
        const target = Math.max(musicStart, Math.min(musicEnd - 0.05, audio.currentTime + sec));
        audio.currentTime = target;
        updateTimeUI(target);
        checkMoment(target);
    }

    // Playback speed: the music, the motion and the effect animation all follow it
    function setRate(rate) {
        playRate = Number(rate) > 0 ? Number(rate) : 1;
        audio.playbackRate = playRate;
        window.Perform.setTimeScale(playRate);
        ui.rateGroup.querySelectorAll('.rate-btn').forEach((b) => {
            b.classList.toggle('is-active', Number(b.dataset.rate) === playRate);
        });
        try {
            sessionStorage.setItem(RATE_KEY, String(playRate));
        } catch (_) { /* ignore */ }
    }

    function seekByClientX(clientX) {
        if (!duration) return;
        const rect = ui.timeline.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / (rect.width || 1)));
        const target = Math.max(musicStart, Math.min(musicEnd, ratio * duration));
        audio.currentTime = target;
        updateTimeUI(target);
        checkMoment(target);
    }

    async function loadSession() {
        const draft = readJson(DRAFT_KEY);
        moments = Array.isArray(draft?.moments)
            ? draft.moments.slice().sort((a, b) => a.start - b.start)
            : [];

        // Show the first moment's design even before playing
        applyMomentDesign(moments[0]?.options || null);
        if (moments[0]) ui.momentLabel.textContent = moments[0].title;

        // Preload every effect used by the moments
        moments.forEach((m) => loadEffect(m.options?.effect));

        const rec = await window.JesterAudioStorage?.loadAudioFromDB();
        if (!rec?.blob) {
            ui.trackName.textContent = 'No music: go back to Edit and add music';
            return;
        }

        audio.src = URL.createObjectURL(rec.blob);
        ui.trackName.textContent = rec.name || 'track';
        await new Promise((resolve) => {
            if (audio.readyState >= 1) return resolve();
            audio.addEventListener('loadedmetadata', resolve, { once: true });
            audio.addEventListener('error', resolve, { once: true });
        });

        duration = Number.isFinite(audio.duration) ? audio.duration : Number(draft?.duration) || 0;
        musicStart = Math.max(0, Math.min(duration, Number(draft?.musicStart) || 0));
        const savedEnd = Number(draft?.musicEnd);
        musicEnd = savedEnd > musicStart ? Math.min(savedEnd, duration) : duration;

        audio.currentTime = musicStart;
        ui.play.disabled = !(duration > 0);
        ui.rewind.disabled = !(duration > 0);
        ui.forward.disabled = !(duration > 0);
        audio.playbackRate = playRate;
        renderTimeline();
        updateTimeUI(musicStart);
        checkMoment(musicStart);
    }

    // Fill the Path dropdown from paths.js, so a new equation shows up by itself
    function fillPathOptions() {
        ui.path.innerHTML = '';
        Object.entries(window.PerformPaths || {}).forEach(([key, p]) => {
            const opt = document.createElement('option');
            opt.value = key;
            opt.textContent = p.label || key;
            ui.path.appendChild(opt);
        });
    }

    // ---------- Start ----------
    initScene();
    fillPathOptions();
    window.Perform.setTrailColorSource(trailColorSource);

    const saved = readJson(SETTINGS_KEY) || {};
    window.Perform.setOptions({ ...window.Perform.DEFAULTS, enabled: true, ...saved });
    // A saved path that no longer exists in paths.js falls back to the default
    if (!window.PerformPaths?.[window.Perform.getOptions().path]) {
        window.Perform.setOptions({ path: window.Perform.DEFAULTS.path });
    }
    settingsToUI({ ...window.Perform.getOptions(), guide: saved.guide, autoReverse: saved.autoReverse });
    bindPanel();

    loadSession().then(rebuildGuide);
    rebuildGuide();
    requestAnimationFrame(animate);

    ui.play.addEventListener('click', () => (playing ? pausePlayback() : startPlayback()));
    ui.timeline.addEventListener('click', (e) => seekByClientX(e.clientX));
    ui.rewind.addEventListener('click', () => seekBy(-SEEK_STEP));
    ui.forward.addEventListener('click', () => seekBy(SEEK_STEP));
    ui.rateGroup.addEventListener('click', (e) => {
        const btn = e.target.closest('.rate-btn');
        if (btn) setRate(btn.dataset.rate);
    });
    setRate(Number(sessionStorage.getItem(RATE_KEY)) || 1);

    // Keyboard: space = play / pause, ← / → = rewind / forward
    window.addEventListener('keydown', (e) => {
        if (e.target.closest('input, select, textarea, button')) return;
        if (e.code === 'Space') {
            e.preventDefault();
            if (!ui.play.disabled) playing ? pausePlayback() : startPlayback();
        } else if (e.key === 'ArrowLeft') {
            seekBy(-SEEK_STEP);
        } else if (e.key === 'ArrowRight') {
            seekBy(SEEK_STEP);
        }
    });
    audio.addEventListener('ended', stopPlayback);

    // Going back to Edit: tell synchro to restore the music from IndexedDB
    ui.modeEdit.addEventListener('click', () => {
        audio.pause();
        sessionStorage.setItem(RETURNING_KEY, '1');
    });
})();