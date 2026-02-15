const Powerups = {
    list: [],
    DROP_CHANCE: 0.15,
    FALL_SPEED: 100,

    // power-up.png is 2x2 grid of 16x16
    // row0: blue frames (weapon), row1: red frames (shield)
    TYPES: {
        weapon: { frames: [0, 1], color: '#4af' },
        shield: { frames: [2, 3], color: '#f64' },
    },

    init() {
        this.list = [];
    },

    trySpawn(x, y) {
        if (Math.random() > this.DROP_CHANCE) return;
        const type = Math.random() < 0.5 ? 'weapon' : 'shield';
        this.list.push({
            x, y, type,
            animFrame: 0,
            animTimer: 0,
        });
    },

    update(dt) {
        for (let i = this.list.length - 1; i >= 0; i--) {
            const p = this.list[i];
            p.y += this.FALL_SPEED * dt;

            // Animate
            p.animTimer += dt;
            if (p.animTimer >= 0.15) {
                p.animTimer -= 0.15;
                const frames = this.TYPES[p.type].frames;
                p.animFrame = (p.animFrame + 1) % frames.length;
            }

            // Off screen
            if (p.y > CANVAS_H + 20) {
                this.list.splice(i, 1);
            }
        }
    },

    draw(ctx) {
        for (const p of this.list) {
            const frames = this.TYPES[p.type].frames;
            const frame = frames[p.animFrame];
            drawFrame(ctx, 'powerUp', frame, p.x, p.y, SCALE);
        }
    },

    getHitRect(p) {
        const s = 14 * SCALE;
        return { x: p.x - s / 2, y: p.y - s / 2, w: s, h: s };
    }
};
