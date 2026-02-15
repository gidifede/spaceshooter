const ENEMY_DEFS = {
    small:  { sprite: 'enemySmall',  hitW: 14, hitH: 14, hp: 1, speed: [80, 140],  score: 100, canShoot: false, sway: [30, 70] },
    medium: { sprite: 'enemyMedium', hitW: 28, hitH: 14, hp: 2, speed: [60, 100],  score: 250, canShoot: true,  sway: [20, 50], fireRate: [2.0, 3.5] },
    big:    { sprite: 'enemyBig',    hitW: 28, hitH: 28, hp: 4, speed: [40, 70],   score: 500, canShoot: true,  sway: [10, 30], fireRate: [1.5, 2.5] },
};

const Enemies = {
    list: [],
    spawnTimer: 0,
    spawnInterval: 1.2,
    minInterval: 0.5,
    speedMult: 1.0,
    waveCount: 0,
    spawningEnabled: true,

    init() {
        this.list = [];
        this.spawnTimer = 0;
        this.waveCount = 0;
        this.spawningEnabled = true;
    },

    update(dt) {
        // Spawn logic
        if (this.spawningEnabled) {
            this.spawnTimer -= dt;
            if (this.spawnTimer <= 0) {
                this.spawnWave();
                this.spawnTimer = this.spawnInterval;
                this.waveCount++;
                if (this.spawnInterval > this.minInterval) {
                    this.spawnInterval -= 0.02;
                }
            }
        }

        // Update enemies
        for (let i = this.list.length - 1; i >= 0; i--) {
            const e = this.list[i];

            // Movement pattern
            if (e.pattern === 'zigzag') {
                e.y += e.speed * dt;
                e.x += Math.sin(e.y * 0.015 + e.phase) * e.sway * 2 * dt;
            } else if (e.pattern === 'sineDown') {
                e.y += e.speed * dt;
                e.x = e.originX + Math.sin(e.elapsed * 1.5 + e.phase) * 80;
            } else {
                // Default: straight down with gentle sway
                e.y += e.speed * dt;
                e.x += Math.sin(e.y * 0.01 + e.phase) * e.sway * dt;
            }

            e.elapsed += dt;

            // Clamp X
            e.x = clamp(e.x, 20, CANVAS_W - 20);

            // Animation
            e.animTimer += dt;
            if (e.animTimer >= 0.2) {
                e.animTimer -= 0.2;
                e.animFrame = (e.animFrame + 1) % SPRITES[e.def.sprite].count;
            }

            // Shooting
            if (e.def.canShoot) {
                e.fireTimer -= dt;
                if (e.fireTimer <= 0 && e.y > 20 && e.y < CANVAS_H - 100) {
                    Bullets.spawnEnemyBullet(e.x, e.y + 10);
                    const [minR, maxR] = e.def.fireRate;
                    e.fireTimer = minR + Math.random() * (maxR - minR);
                }
            }

            // Remove if off-screen
            if (e.y > CANVAS_H + 40) {
                this.list.splice(i, 1);
            }
        }
    },

    _pickType() {
        // Early waves: only small. Gradually introduce medium and big.
        const w = this.waveCount;
        if (w < 3) return 'small';
        if (w < 6) return Math.random() < 0.3 ? 'medium' : 'small';
        if (w < 10) {
            const r = Math.random();
            if (r < 0.15) return 'big';
            if (r < 0.45) return 'medium';
            return 'small';
        }
        // Late waves: all types
        const r = Math.random();
        if (r < 0.2) return 'big';
        if (r < 0.5) return 'medium';
        return 'small';
    },

    _pickPattern(type) {
        if (type === 'small') return 'default';
        if (type === 'medium') return Math.random() < 0.5 ? 'zigzag' : 'default';
        return Math.random() < 0.5 ? 'sineDown' : 'zigzag';
    },

    spawnWave() {
        const count = 1 + Math.floor(Math.random() * 3);
        const spacing = CANVAS_W / (count + 1);
        for (let i = 0; i < count; i++) {
            const type = this._pickType();
            const def = ENEMY_DEFS[type];
            const [minSpd, maxSpd] = def.speed;
            const [minSway, maxSway] = def.sway;
            const x = spacing * (i + 1) + (Math.random() - 0.5) * 40;
            const fireTimer = def.canShoot
                ? def.fireRate[0] + Math.random() * (def.fireRate[1] - def.fireRate[0])
                : 999;

            this.list.push({
                x,
                y: -30 - i * 20,
                originX: x,
                speed: (minSpd + Math.random() * (maxSpd - minSpd)) * this.speedMult,
                hp: def.hp,
                def,
                type,
                animFrame: 0,
                animTimer: 0,
                elapsed: 0,
                phase: Math.random() * Math.PI * 2,
                sway: minSway + Math.random() * (maxSway - minSway),
                pattern: this._pickPattern(type),
                fireTimer,
            });
        }
    },

    draw(ctx) {
        for (const e of this.list) {
            drawFrame(ctx, e.def.sprite, e.animFrame, e.x, e.y, SCALE);
        }
    },

    getHitRect(e) {
        const w = e.def.hitW * SCALE;
        const h = e.def.hitH * SCALE;
        return { x: e.x - w / 2, y: e.y - h / 2, w, h };
    }
};
