const Bullets = {
    playerBullets: [],
    enemyBullets: [],

    // Laser bolt frames: row0 = pink (enemy), row1 = blue (player)
    PLAYER_FRAME: 3,  // blue elongated
    ENEMY_FRAME: 1,   // pink elongated

    PLAYER_SPEED: 400,
    ENEMY_SPEED: 180,

    init() {
        this.playerBullets = [];
        this.enemyBullets = [];
    },

    spawnPlayerBullet(x, y) {
        this.playerBullets.push({ x, y });
    },

    spawnEnemyBullet(x, y) {
        this.enemyBullets.push({ x, y, vx: 0, vy: this.ENEMY_SPEED, isFireball: false });
    },

    update(dt) {
        for (let i = this.playerBullets.length - 1; i >= 0; i--) {
            this.playerBullets[i].y -= this.PLAYER_SPEED * dt;
            if (this.playerBullets[i].y < -20) this.playerBullets.splice(i, 1);
        }
        for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
            const b = this.enemyBullets[i];
            b.x += (b.vx || 0) * dt;
            b.y += (b.vy || this.ENEMY_SPEED) * dt;

            // Fireball animation
            if (b.isFireball) {
                b.animTimer = (b.animTimer || 0) + dt;
                if (b.animTimer >= 0.1) {
                    b.animTimer -= 0.1;
                    b.animFrame = ((b.animFrame || 0) + 1) % SPRITES.fireball.count;
                }
            }

            if (b.y > CANVAS_H + 20 || b.y < -20 || b.x < -20 || b.x > CANVAS_W + 20) {
                this.enemyBullets.splice(i, 1);
            }
        }
    },

    draw(ctx) {
        const s = SCALE;
        for (const b of this.playerBullets) {
            drawFrame(ctx, 'laserBolts', this.PLAYER_FRAME, b.x, b.y, s);
        }
        for (const b of this.enemyBullets) {
            if (b.isFireball) {
                drawFrame(ctx, 'fireball', b.animFrame || 0, b.x, b.y, s);
            } else {
                drawFrame(ctx, 'laserBolts', this.ENEMY_FRAME, b.x, b.y, s);
            }
        }
    },

    getPlayerBulletRect(b) {
        const w = 6 * SCALE;
        const h = 12 * SCALE;
        return { x: b.x - w / 2, y: b.y - h / 2, w, h };
    },

    getEnemyBulletRect(b) {
        const size = b.isFireball ? 18 : 6;
        const w = size * SCALE;
        const h = size * SCALE;
        return { x: b.x - w / 2, y: b.y - h / 2, w, h };
    }
};
