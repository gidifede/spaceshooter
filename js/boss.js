const Boss = {
    active: false,
    x: 0,
    y: 0,
    targetY: 80,
    hp: 0,
    maxHp: 0,
    alive: false,

    // Movement
    moveDir: 1,
    moveSpeed: 60,

    // Thrust animation
    thrustFrame: 0,
    thrustTimer: 0,

    // Firing
    fireTimer: 0,
    fireRate: 1.8,
    fireballSpeed: 160,

    // Hitbox (relative to boss sprite at SCALE=1 — boss is 192x144 so we use a smaller core)
    HIT_W: 140,
    HIT_H: 100,

    init() {
        this.active = false;
        this.alive = false;
    },

    spawn(hpMultiplier) {
        this.active = true;
        this.alive = true;
        this.maxHp = 30 * (hpMultiplier || 1);
        this.hp = this.maxHp;
        this.x = CANVAS_W / 2;
        this.y = -120;
        this.targetY = 90;
        this.moveDir = 1;
        this.fireTimer = 2.0; // initial delay before first shot
        this.moveSpeed = 50 + 20 * (hpMultiplier || 1);
        this.fireRate = Math.max(0.6, 1.8 - 0.3 * (hpMultiplier || 1));
    },

    update(dt) {
        if (!this.active) return;

        // Enter phase: slide down
        if (this.y < this.targetY) {
            this.y += 40 * dt;
            if (this.y >= this.targetY) this.y = this.targetY;
            return;
        }

        if (!this.alive) return;

        // Horizontal movement
        this.x += this.moveDir * this.moveSpeed * dt;
        if (this.x > CANVAS_W - 100) this.moveDir = -1;
        if (this.x < 100) this.moveDir = 1;

        // Thrust animation
        this.thrustTimer += dt;
        if (this.thrustTimer >= 0.1) {
            this.thrustTimer -= 0.1;
            this.thrustFrame = (this.thrustFrame + 1) % SPRITES.bossThrust.count;
        }

        // Firing fireballs
        this.fireTimer -= dt;
        if (this.fireTimer <= 0) {
            this._shoot();
            this.fireTimer = this.fireRate;
        }
    },

    _shoot() {
        // Shoot 3 fireballs in a spread
        const angles = [-0.3, 0, 0.3];
        for (const a of angles) {
            Bullets.enemyBullets.push({
                x: this.x,
                y: this.y + 60,
                vx: Math.sin(a) * this.fireballSpeed,
                vy: Math.cos(a) * this.fireballSpeed,
                isFireball: true,
                animFrame: 0,
                animTimer: 0,
            });
        }
    },

    takeDamage() {
        if (!this.alive) return;
        this.hp--;
        Audio.play('hit');
        if (this.hp <= 0) {
            this.alive = false;
            // Big explosion sequence
            for (let i = 0; i < 5; i++) {
                const ox = (Math.random() - 0.5) * 120;
                const oy = (Math.random() - 0.5) * 80;
                setTimeout(() => {
                    Explosions.spawn(this.x + ox, this.y + oy, 'boss');
                }, i * 200);
            }
            Audio.play('explosion');
            return true; // boss defeated
        }
        return false;
    },

    // Which damage frame to show (0-4 based on HP percentage)
    _damageFrame() {
        const ratio = this.hp / this.maxHp;
        if (ratio > 0.8) return 0;
        if (ratio > 0.6) return 1;
        if (ratio > 0.4) return 2;
        if (ratio > 0.2) return 3;
        return 4;
    },

    draw(ctx) {
        if (!this.active) return;

        // Scale boss down a bit — it's 192x144 native, at SCALE=3 that's huge
        // Use scale 1.5 for the boss
        const bossScale = 1.5;

        if (this.alive) {
            // Thrust behind boss
            drawFrame(ctx, 'bossThrust', this.thrustFrame, this.x, this.y - 85 * bossScale, bossScale);

            // Boss body (damage frame)
            drawFrame(ctx, 'boss', this._damageFrame(), this.x, this.y, bossScale);

            // HP bar
            const barW = 160;
            const barH = 8;
            const barX = this.x - barW / 2;
            const barY = this.y + 80;
            ctx.fillStyle = '#400';
            ctx.fillRect(barX, barY, barW, barH);
            ctx.fillStyle = '#f22';
            ctx.fillRect(barX, barY, barW * (this.hp / this.maxHp), barH);
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 1;
            ctx.strokeRect(barX, barY, barW, barH);
        }
    },

    getHitRect() {
        const bossScale = 1.5;
        const w = this.HIT_W * bossScale;
        const h = this.HIT_H * bossScale;
        return { x: this.x - w / 2, y: this.y - h / 2, w, h };
    }
};
