const Background = {
    layers: [],
    level: 1,

    // Different layer configs per level (index into BG_LAYERS + speed override)
    LEVEL_CONFIGS: {
        1: [
            { idx: 0, speed: 0.2 },  // nebula
            { idx: 1, speed: 0.4 },  // stars
            { idx: 2, speed: 0.6 },  // far planets
        ],
        2: [
            { idx: 0, speed: 0.25 },
            { idx: 1, speed: 0.5 },
            { idx: 3, speed: 0.7 },  // big planet
            { idx: 2, speed: 0.9 },  // far planets closer
        ],
        3: [
            { idx: 0, speed: 0.3 },
            { idx: 1, speed: 0.6 },
            { idx: 4, speed: 0.8 },  // ring planet
            { idx: 3, speed: 1.0 },  // big planet close
            { idx: 2, speed: 1.2 },  // far planets very close
        ],
    },

    init() {
        // Default: all layers
        this.layers = BG_LAYERS.map((def, i) => ({
            img: images['bg' + i],
            speed: def.speed,
            y: 0,
        }));
        this.level = 1;
    },

    setLevel(level) {
        this.level = level;
        const cfg = this.LEVEL_CONFIGS[level] || this.LEVEL_CONFIGS[1];
        this.layers = cfg.map(entry => ({
            img: images['bg' + entry.idx],
            speed: entry.speed,
            y: 0,
        }));
    },

    update(dt) {
        for (const layer of this.layers) {
            layer.y += layer.speed * 60 * dt;
        }
    },

    draw(ctx) {
        for (const layer of this.layers) {
            const img = layer.img;
            if (!img) continue;

            const scale = CANVAS_W / img.width;
            const drawH = img.height * scale;
            const offset = layer.y % drawH;

            for (let y = -drawH + offset; y < CANVAS_H; y += drawH) {
                ctx.drawImage(img, 0, 0, img.width, img.height, 0, y, CANVAS_W, drawH);
            }
        }
    }
};
