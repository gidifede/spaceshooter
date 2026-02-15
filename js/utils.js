// --- Sprite frame definitions ---
// Each entry: { file, frameW, frameH, cols, rows, count }
const SPRITES = {
    ship:           { file: 'assets/sprites/ship.png',            frameW: 16, frameH: 24, cols: 5, rows: 2, count: 10 },
    laserBolts:     { file: 'assets/sprites/laser-bolts.png',     frameW: 16, frameH: 16, cols: 2, rows: 2, count: 4 },
    enemySmall:     { file: 'assets/sprites/enemy-small.png',     frameW: 16, frameH: 16, cols: 2, rows: 1, count: 2 },
    enemyMedium:    { file: 'assets/sprites/enemy-medium.png',    frameW: 32, frameH: 16, cols: 2, rows: 1, count: 2 },
    enemyBig:       { file: 'assets/sprites/enemy-big.png',       frameW: 32, frameH: 32, cols: 2, rows: 1, count: 2 },
    boss:           { file: 'assets/sprites/boss.png',            frameW: 192, frameH: 144, cols: 5, rows: 1, count: 5 },
    bossThrust:     { file: 'assets/sprites/boss-thrust.png',     frameW: 64,  frameH: 48,  cols: 4, rows: 1, count: 4 },
    fireball:       { file: 'assets/sprites/fireball.png',        frameW: 26,  frameH: 26,  cols: 3, rows: 1, count: 3 },
    powerUp:        { file: 'assets/sprites/power-up.png',        frameW: 16,  frameH: 16,  cols: 2, rows: 2, count: 4 },
    explosion:      { file: 'assets/sprites/explosion.png',       frameW: 16, frameH: 16, cols: 5, rows: 1, count: 5 },
    explosionBig:   { file: 'assets/sprites/explosion-big.png',   frameW: 64, frameH: 64, cols: 8, rows: 1, count: 8 },
    explosionLarge: { file: 'assets/sprites/explosion-large.png', frameW: 32, frameH: 32, cols: 8, rows: 1, count: 8 },
    explosionBoss:  { file: 'assets/sprites/explosion-boss.png',  frameW: 80, frameH: 80, cols: 7, rows: 1, count: 7 },
};

// Parallax background layers (back to front)
const BG_LAYERS = [
    { file: 'assets/backgrounds/parallax-space-backgound.png',    speed: 0.2 },
    { file: 'assets/backgrounds/parallax-space-stars.png',        speed: 0.4 },
    { file: 'assets/backgrounds/parallax-space-far-planets.png',  speed: 0.6 },
    { file: 'assets/backgrounds/parallax-space-big-planet.png',   speed: 0.8 },
    { file: 'assets/backgrounds/parallax-space-ring-planet.png',  speed: 1.0 },
];

const CANVAS_W = 480;
const CANVAS_H = 640;
const SCALE = 3; // pixel art scale factor

// --- Asset loader ---
const images = {};

function loadImage(key, src) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => { images[key] = img; resolve(img); };
        img.onerror = () => { console.warn('Failed to load:', src); resolve(null); };
        img.src = src;
    });
}

async function loadAllAssets() {
    const promises = [];
    for (const [key, def] of Object.entries(SPRITES)) {
        promises.push(loadImage(key, def.file));
    }
    for (let i = 0; i < BG_LAYERS.length; i++) {
        promises.push(loadImage('bg' + i, BG_LAYERS[i].file));
    }
    await Promise.all(promises);
}

// --- Draw a single frame from a spritesheet ---
function drawFrame(ctx, spriteKey, frameIndex, x, y, scale) {
    const def = SPRITES[spriteKey];
    const img = images[spriteKey];
    if (!img) return;
    const col = frameIndex % def.cols;
    const row = Math.floor(frameIndex / def.cols);
    const sx = col * def.frameW;
    const sy = row * def.frameH;
    const dw = def.frameW * scale;
    const dh = def.frameH * scale;
    ctx.drawImage(img, sx, sy, def.frameW, def.frameH, x - dw / 2, y - dh / 2, dw, dh);
}

// --- Collision detection (AABB) ---
function rectsOverlap(ax, ay, aw, ah, bx, by, bw, bh) {
    return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}

// --- Clamp ---
function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
}
