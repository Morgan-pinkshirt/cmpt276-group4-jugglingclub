// Path library: 4 polar curves r(θ), turned into Cartesian equations
//   x = r(θ) · cos θ,   y = r(θ) · sin θ,   z = 0
// R is the path size (the "Size" slider): every curve is scaled so its farthest point is at distance R.
// The hand is the center (0, 0, 0), so with Motion = "Point out from the hand" the product points away from the center.
//
// Each path has: label (dropdown text), x(t, R), y(t, R), optional z(t, R), optional period.
// period = how far t goes for one full loop. At Speed 1, one loop takes period / 2π seconds.
(function () {
    const TAU = Math.PI * 2;
    const { sin, cos } = Math;

    // Flower = rose r = cos(kθ). k even -> 2k petals, k odd -> k petals.
    const FLOWER_K = 2; // 4 petals (like r = 2cos2θ). Use 3 for 3 petals, 4 for 8 petals.

    // Inner Loop = limaçon r = a + b cos θ. Inner loop size = b − a, outer loop size = a + b.
    // Bigger LOOP_B (compared to LOOP_A) = bigger inner loop. 1 and 2 = small, 1 and 3 = half, 1 and 5 = two thirds.
    const LOOP_A = 1;
    const LOOP_B = 3;
    // Center the shape and scale it to fit R (measured once from the curve itself)
    const LOOP = (function () {
        let minX = Infinity, maxX = -Infinity, maxY = 0;
        for (let i = 0; i < 2000; i++) {
            const th = (i / 2000) * TAU;
            const r = LOOP_A + LOOP_B * cos(th);
            const x = r * cos(th);
            const y = r * sin(th);
            minX = Math.min(minX, x);
            maxX = Math.max(maxX, x);
            maxY = Math.max(maxY, Math.abs(y));
        }
        const cx = (minX + maxX) / 2;
        return { cx, k: 1 / Math.max((maxX - minX) / 2, maxY) };
    })();

    // Spiral = Archimedes spiral r = aθ. It goes out SPIRAL_TURNS turns, then comes back in on the same line,
    // so the product never jumps from the outside back to the center.
    const SPIRAL_TURNS = 3;
    function spiralState(t, R) {
        const period = TAU * SPIRAL_TURNS * 2;            // out + back in
        const u = (((t % period) + period) % period) / period; // 0..1
        const s = u < 0.5 ? u * 2 : 2 - u * 2;              // 0 -> 1 -> 0
        return { r: R * s, theta: s * SPIRAL_TURNS * TAU };
    }

    window.PerformPaths = {
        circle: {
            label: 'Circle',
            // r = R
            // x = R cos θ,  y = R sin θ
            x: (t, R) => R * cos(t),
            y: (t, R) => R * sin(t)
        },

        flower: {
            label: 'Flower',
            // r = R cos(2θ)  (4-petal rose)
            // x = R cos(2θ) cos θ,  y = R cos(2θ) sin θ
            x: (t, R) => R * cos(FLOWER_K * t) * cos(t),
            y: (t, R) => R * cos(FLOWER_K * t) * sin(t),
            period: FLOWER_K % 2 === 1 ? Math.PI : TAU // odd k repeats after π
        },

        innerLoop: {
            label: 'Inner Loop',
            // Limaçon r = a + b cos θ (big loop with a small loop inside), centered on screen,
            // scaled so the whole shape fits inside the Size R
            // x = k((a + b cos θ) cos θ − cx),  y = k (a + b cos θ) sin θ
            x: (t, R) => R * LOOP.k * ((LOOP_A + LOOP_B * cos(t)) * cos(t) - LOOP.cx),
            y: (t, R) => R * LOOP.k * (LOOP_A + LOOP_B * cos(t)) * sin(t),
            // The hand stays at the curve's pole, so "Point out from the hand" keeps the same look
            hand: (t, R) => ({ x: -R * LOOP.k * LOOP.cx, y: 0, z: 0 })
        },

        spiral: {
            label: 'Spiral',
            // Archimedes spiral r = aθ, out 3 turns and back in
            // x = r cos θ,  y = r sin θ   with r = R·s, θ = s·3·2π, s going 0 -> 1 -> 0
            x: (t, R) => {
                const { r, theta } = spiralState(t, R);
                return r * cos(theta);
            },
            y: (t, R) => {
                const { r, theta } = spiralState(t, R);
                return r * sin(theta);
            },
            period: TAU * SPIRAL_TURNS * 2
        }
    };

    Object.values(window.PerformPaths).forEach((p) => {
        if (!p.period) p.period = TAU;
    });
})();