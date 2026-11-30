(function () {
    const state = {
        savedProducts: [],     // [{ id, name, type, raw }] from /api/saved-products
        moments: [],
        currentMoment: null,
        activePlayingMoment: null
    };

    const dom = {
        panel: document.getElementById('momentEditPanel'),
        btnTogglePanel: document.getElementById('btnTogglePanel'),
        btnExpandPanel: document.getElementById('btnExpandPanel'),

        momentTitleEdit: document.getElementById('momentEditTitleInput'),
        btnChooseProduct: document.getElementById('btnChooseSavedProduct'),
        savedProductLabel: document.getElementById('savedProductLabel'),
        btnEditIn3D: document.getElementById('btnEditMomentIn3D'),

        momentBadge: document.getElementById('activeMomentBadge'),
        panelMomentsCount: document.getElementById('panelMomentsCount'),
        momentListContainer: document.getElementById('momentListContainer'),

        btnDemo: document.getElementById('btnModeDemo')
    };

    // ---------- 3D stage = iframe /customsave?UID=new&embed=1 (templates/sim/view.html, default design) ----------
    const STAGE_URL = window.JESTER_3D_URL || '/customsave?UID=new';

    // Adds query parameters to STAGE_URL, which may already contain "?"
    function stageUrl(params) {
        const url = new URL(STAGE_URL, window.location.origin);
        Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
        return url.pathname + url.search;
    }
    const stage = {
        frame: document.getElementById('stageFrame'),
        ready: false,
        pending: null,
        lastKey: null
    };

    function sendToStage(options, force) {
        const win = stage.frame?.contentWindow;
        if (!win) return;
        const key = JSON.stringify(options || {});
        if (!force && key === stage.lastKey) return;
        stage.lastKey = key;
        win.postMessage({ type: 'applyMoment', options: options || {} }, window.location.origin);
    }

    // momentEdit.js calls this whenever a moment is selected, entered or updated
    window.applyMomentOptions = function (options) {
        stage.pending = options || {};
        if (stage.ready) sendToStage(stage.pending, false);
    };

    function markStageReady() {
        stage.ready = true;
        if (stage.pending) sendToStage(stage.pending, true);
    }

    if (stage.frame) {
        stage.frame.addEventListener('load', markStageReady);
        stage.frame.src = stageUrl({ embed: '1' });
    }

    // ---------- "Edit Design in 3D": modal with /customsave?UID=new&embed=edit ----------
    const editor = { overlay: null, frame: null, momentId: null, options: null };

    function closeMomentEditor() {
        editor.overlay?.remove();
        editor.overlay = null;
        editor.frame = null;
        editor.momentId = null;
        editor.options = null;
    }

    function openMomentEditor(moment) {
        if (!moment || !moment.id || editor.overlay) return;

        const overlay = document.createElement('div');
        overlay.className = 'design-modal';

        const box = document.createElement('div');
        box.className = 'design-modal-box';

        const head = document.createElement('div');
        head.className = 'design-modal-head';
        const title = document.createElement('span');
        title.textContent = `Edit design: ${moment.title || ''}`;
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 't-btn';
        closeBtn.textContent = 'Close';
        closeBtn.addEventListener('click', closeMomentEditor);
        head.append(title, closeBtn);

        const frame = document.createElement('iframe');
        frame.className = 'design-modal-frame';
        frame.title = '3D editor';
        frame.src = stageUrl({ embed: 'edit', moment: moment.id });

        box.append(head, frame);
        overlay.append(box);
        document.body.append(overlay);

        editor.overlay = overlay;
        editor.frame = frame;
        editor.momentId = moment.id;
        editor.options = moment.options || {};
    }

    window.addEventListener('message', (e) => {
        if (e.origin !== window.location.origin) return;
        const msg = e.data;
        if (!msg || typeof msg.type !== 'string') return;

        if (msg.type === 'stageReady') {
            if (e.source === stage.frame?.contentWindow) {
                markStageReady();
            } else if (editor.frame && e.source === editor.frame.contentWindow) {
                editor.frame.contentWindow.postMessage(
                    { type: 'applyMoment', options: editor.options || {} },
                    window.location.origin
                );
            }
            return;
        }

        if (msg.type === 'saveMoment') {
            if (!editor.frame || e.source !== editor.frame.contentWindow) return;
            if (!msg.momentId || msg.momentId !== editor.momentId) return;
            const id = editor.momentId;
            closeMomentEditor();
            const updated = window.MusicEditorAPI?.updateMoment?.(id, { options: msg.options || {} });
            if (updated) {
                state.currentMoment = updated;
                renderStage();
            }
        }
    });

    function setPanelCollapsed(collapsed) {
        if (!dom.panel || !dom.btnExpandPanel) return;
        dom.panel.classList.toggle('is-collapsed', collapsed);
        dom.btnExpandPanel.classList.toggle('is-hidden', !collapsed);
        setTimeout(() => window.dispatchEvent(new Event('resize')), 210);
    }

    // ---------- Saved products (3D designs) from the server ----------
    function toProductItem(p, i) {
        return {
            id: String(p.id ?? p.name ?? `prod_${i}`),
            name: p.name || p.title || `Product #${i + 1}`,
            type: p.type || p.productType || 'club',
            raw: p
        };
    }

    async function loadProducts({ throwOnError = false } = {}) {
        try {
            const response = await fetch('/api/saved-products', {
                credentials: 'same-origin',
                cache: 'no-store'
            });
            if (response.status === 401) throw new Error('Please log in first.');
            if (!response.ok) throw new Error(`Failed to load saved products (${response.status}).`);
            const products = await response.json();
            if (!Array.isArray(products)) throw new Error('Invalid saved products response.');
            state.savedProducts = products.map(toProductItem);
        } catch (err) {
            console.error('Failed to load saved products:', err);
            state.savedProducts = [];
            if (throwOnError) throw err;
        }
        syncFormToMoment(state.currentMoment);
    }

    // Saves made with optionsJson carry every option (staff knobs, poi colors...);
    // older saves only have the basic columns
    function productToOptions(product) {
        const raw = product.raw || {};
        if (raw.options && typeof raw.options === 'object' &&
            !Array.isArray(raw.options) && Object.keys(raw.options).length > 0) {
            return JSON.parse(JSON.stringify(raw.options));
        }
        const productColor = raw.productColor || raw.handleColor || '#ff5733';
        const brightness = Number(raw.brightness);
        const saturation = Number(raw.saturation);
        return {
            productType: raw.productType || raw.type || product.type,
            productColor,
            handleColor: productColor,
            bodyColor: raw.bodyColor || '#ffffff',
            ballColor: productColor,
            poiHeadColor: productColor,
            poiTetherColor: raw.bodyColor || '#cccccc',
            ringColor: productColor,
            brightness: Number.isFinite(brightness) ? brightness : 1,
            saturation: Number.isFinite(saturation) ? saturation : 1,
            effect: raw.effect || 'none'
        };
    }

    // Choosing a product links it to the selected moment right away
    function linkProductToMoment(product) {
        const current = state.currentMoment;
        if (!current || !window.MusicEditorAPI?.updateMoment) return;
        const updated = window.MusicEditorAPI.updateMoment(current.id, {
            options: productToOptions(product),
            synchro: { ...(current.synchro || {}), productId: product.id, projectName: product.name }
        });
        if (updated) {
            state.currentMoment = updated;
            syncFormToMoment(updated);
            renderStage();
        }
    }

    // ---------- "Choose Saved Product" picker ----------
    let savedPicker = null;

    function closeSavedPicker() {
        savedPicker?.remove();
        savedPicker = null;
    }

    async function openSavedPicker() {
        if (savedPicker || !state.currentMoment) return;

        const overlay = document.createElement('div');
        overlay.className = 'design-modal';
        overlay.addEventListener('click', (event) => {
            if (event.target === overlay) closeSavedPicker();
        });

        const box = document.createElement('div');
        box.className = 'design-modal-box saved-picker-box';
        const head = document.createElement('div');
        head.className = 'design-modal-head';
        const title = document.createElement('span');
        title.textContent = 'Choose Saved Product';
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 't-btn';
        closeBtn.textContent = 'Close';
        closeBtn.addEventListener('click', closeSavedPicker);
        head.append(title, closeBtn);

        const list = document.createElement('div');
        list.className = 'saved-picker-list';
        const note = document.createElement('div');
        note.className = 'moment-list-empty';
        note.textContent = 'Loading saved Products...';
        list.append(note);
        box.append(head, list);
        overlay.append(box);
        document.body.append(overlay);
        savedPicker = overlay;

        try {
            await loadProducts({ throwOnError: true });
            if (savedPicker !== overlay) return;
            list.innerHTML = '';
            if (!state.savedProducts.length) {
                note.textContent = 'No saved Products yet.';
                list.append(note);
                return;
            }

            state.savedProducts.forEach((product) => {
                const raw = product.raw || {};
                const options = raw.options && typeof raw.options === 'object' ? raw.options : {};
                const item = document.createElement('button');
                item.type = 'button';
                item.className = 'saved-picker-item';

                const name = document.createElement('span');
                name.className = 'saved-picker-name';
                name.textContent = product.name;

                const meta = document.createElement('span');
                meta.className = 'saved-picker-meta';
                meta.textContent = `${options.productType || product.type} · ${options.effect || raw.effect || 'none'}`;

                const swatchA = document.createElement('span');
                swatchA.className = 'saved-picker-swatch';
                swatchA.style.backgroundColor = options.productColor || options.ballColor ||
                    options.colorKnob1 || raw.productColor || '#ffffff';
                const swatchB = document.createElement('span');
                swatchB.className = 'saved-picker-swatch';
                swatchB.style.backgroundColor = options.bodyColor || options.colorStaff ||
                    raw.bodyColor || '#ffffff';

                item.append(name, meta, swatchA, swatchB);
                item.addEventListener('click', () => {
                    closeSavedPicker();
                    linkProductToMoment(product);
                });
                list.append(item);
            });
        } catch (error) {
            if (savedPicker !== overlay) return;
            list.innerHTML = '';
            note.textContent = `Could not load Products: ${error.message}`;
            list.append(note);
        }
    }

    // ---------- Moment Edit panel ----------
    function syncFormToMoment(m) {
        const hasMoment = Boolean(m);
        if (dom.momentTitleEdit) dom.momentTitleEdit.disabled = !hasMoment;
        if (dom.btnEditIn3D) dom.btnEditIn3D.disabled = !hasMoment;
        if (dom.btnChooseProduct) dom.btnChooseProduct.disabled = !hasMoment;

        if (!m) {
            if (dom.momentTitleEdit) dom.momentTitleEdit.value = '';
            if (dom.savedProductLabel) dom.savedProductLabel.textContent = 'No Product linked';
            return;
        }

        // Do not overwrite what the user is typing
        if (dom.momentTitleEdit && document.activeElement !== dom.momentTitleEdit) {
            dom.momentTitleEdit.value = m.title || '';
        }
        if (dom.savedProductLabel) {
            const linkedId = m.synchro?.productId == null ? '' : String(m.synchro.productId);
            const linked = state.savedProducts.find((p) => p.id === linkedId);
            const linkedName = m.synchro?.projectName || linked?.name;
            dom.savedProductLabel.textContent = linkedName ? `Linked: ${linkedName}` : 'No Product linked';
        }
    }

    function renderMomentList() {
        if (dom.panelMomentsCount) {
            dom.panelMomentsCount.textContent = String(state.moments.length);
        }
        if (!dom.momentListContainer) return;

        dom.momentListContainer.innerHTML = '';
        if (!state.moments.length) {
            dom.momentListContainer.innerHTML = '<div class="moment-list-empty">No moments created yet.</div>';
            return;
        }

        state.moments.forEach((m) => {
            const item = document.createElement('div');
            item.className = `moment-list-item ${m.id === state.currentMoment?.id ? 'is-selected' : ''}`;
            const titleEl = document.createElement('span');
            titleEl.textContent = m.title;
            const timeEl = document.createElement('span');
            timeEl.className = 'moment-list-item-time';
            timeEl.textContent = `${m.start}s–${m.end}s`;
            item.append(titleEl, timeEl);
            item.addEventListener('click', () => {
                window.MusicEditorAPI?.selectMoment?.(m.id);
            });
            dom.momentListContainer.appendChild(item);
        });
    }

    // Moment title: applied on Enter or when leaving the field
    function applyTitle() {
        const current = state.currentMoment;
        const title = dom.momentTitleEdit?.value.trim();
        if (!current || !title || title === current.title) return;
        const updated = window.MusicEditorAPI?.updateMoment?.(current.id, { title });
        if (updated) {
            state.currentMoment = updated;
            renderStage();
        }
    }

    // "Selected Moment" badge: the moment playing, or the selected one
    function renderStage() {
        const mom = window.MusicPlayerAPI?.isPlaying?.()
            ? (state.activePlayingMoment || state.currentMoment)
            : state.currentMoment;
        if (dom.momentBadge) dom.momentBadge.textContent = mom ? mom.title : 'None';
    }

    // ---------- Events ----------
    dom.btnTogglePanel?.addEventListener('click', () => setPanelCollapsed(true));
    dom.btnExpandPanel?.addEventListener('click', () => setPanelCollapsed(false));
    dom.btnChooseProduct?.addEventListener('click', openSavedPicker);

    dom.momentTitleEdit?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            dom.momentTitleEdit.blur(); // blur fires "change", which applies the title
        } else if (e.key === 'Escape') {
            dom.momentTitleEdit.value = state.currentMoment?.title || '';
            dom.momentTitleEdit.blur();
        }
    });
    dom.momentTitleEdit?.addEventListener('change', applyTitle);

    window.addEventListener('musicEditor:momentsUpdated', (e) => {
        state.moments = e.detail?.moments || [];
        if (state.currentMoment) {
            state.currentMoment = state.moments.find((m) => m.id === state.currentMoment.id) || null;
        }
        if (state.activePlayingMoment) {
            state.activePlayingMoment = state.moments.find((m) => m.id === state.activePlayingMoment.id) || null;
        }
        syncFormToMoment(state.currentMoment);
        renderMomentList();
        renderStage();
    });

    window.addEventListener('musicEditor:momentSelected', (e) => {
        state.currentMoment = e.detail?.moment || null;
        if (!state.currentMoment) state.activePlayingMoment = null;
        syncFormToMoment(state.currentMoment);
        renderMomentList();
        renderStage();
    });

    window.addEventListener('musicEditor:momentEntered', (e) => {
        state.activePlayingMoment = e.detail?.moment || null;
        renderStage();
    });

    window.addEventListener('musicEditor:playbackTick', (e) => {
        const cur = e.detail?.currentTime ?? 0;
        const next = state.moments.find((m) => cur >= m.start && cur <= m.end) || null;
        if (next?.id !== state.activePlayingMoment?.id) {
            state.activePlayingMoment = next;
            renderStage();
        }
    });

    window.addEventListener('musicEditor:playbackStopped', () => {
        state.activePlayingMoment = null;
        renderStage();
    });

    window.addEventListener('musicEditor:cleared', () => {
        state.moments = [];
        state.currentMoment = null;
        state.activePlayingMoment = null;
        syncFormToMoment(null);
        renderMomentList();
        renderStage();
    });

    // ---------- Edit / Demo switch: Demo opens /perform ----------
    const PERFORM_URL = window.JESTER_PERFORM_URL || '/perform';

    function syncDemoButton() {
        if (!dom.btnDemo) return;
        const hasMusic = (window.MusicEditorAPI?.getMusicRange?.().duration || 0) > 0;
        dom.btnDemo.disabled = !hasMusic;
        dom.btnDemo.title = hasMusic ? 'Play the show in Perform' : 'Add music first';
    }

    dom.btnDemo?.addEventListener('click', () => {
        // Moments go through sessionStorage, the music through IndexedDB ("currentTrack")
        window.MusicEditorAPI?.persistMomentsDraft?.();
        // So synchro restores the music when the user comes back with Edit
        sessionStorage.setItem('synchroReturningFrom3D', '1');
        // Keep the open Synchro project, so "Save Moments" still updates it after coming back
        const projectId = window.SynchroProjectAPI?.getCurrentProjectId?.();
        if (projectId != null) {
            sessionStorage.setItem('synchroResumeProject', JSON.stringify({
                id: projectId,
                name: window.SynchroProjectAPI?.getCurrentProjectName?.() || ''
            }));
        } else {
            sessionStorage.removeItem('synchroResumeProject');
        }
        window.location.href = PERFORM_URL;
    });

    window.addEventListener('musicEditor:loaded', syncDemoButton);
    window.addEventListener('musicEditor:cleared', syncDemoButton);
    syncDemoButton();

    window.SynchroAPI = {
        openMomentEditor,
        setSavedProducts(list) {
            state.savedProducts = Array.isArray(list) ? list.map(toProductItem) : [];
            syncFormToMoment(state.currentMoment);
        }
    };

    syncFormToMoment(null);
    loadProducts();
})();