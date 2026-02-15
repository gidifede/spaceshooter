const Player = {
    x: 0,
    y: 0,
    speed: 200,
    animFrame: 0,
    animTimer: 0,
    animSpeed: 0.1,
    fireCooldown: 0,
    fireRate: 0.18,
    lives: 3,
    alive: true,
    respawnTimer: 0,
    invincibleTimer: 0,
    hitW: 12 * SCALE,
    hitH: 16 * SCALE,

    // M2: weapon & shield
    weaponLevel: 0,  // 0=single, 1=double, 2=triple
    hasShield: false,

    init() {
        this.x = CANVAS_W / 2;
        this.y = CANVAS_H - 80;
        this.lives = 3;
        this.alive = true;
        this.respawnTimer = 0;
        this.invincibleTimer = 0;
        this.fireCooldown = 0;
        this.weaponLevel = 0;
        this.hasShield = false;
    },

    applyPowerup(type) {
        if (type === 'weapon') {
            if (this.weaponLevel < 2) this.weaponLevel++;
        } else if (type === 'shield') {
            this.hasShield = true;
        }
        Audio.play('powerup');
    },

    update(dt) {
        if (!this.alive) {
            this.respawnTimer -= dt;
            if (this.respawnTimer <= 0) {
                if (this.lives > 0) {
                    this.alive = true;
                    this.x = CANVAS_W / 2;
                    this.y = CANVAS_H - 80;
                    this.invincibleTimer = 2.0;
                    this.weaponLevel = 0;
                    this.hasShield = false;
                }
            }
            return;
        }

        if (this.invincibleTimer > 0) {
            this.invincibleTimer -= dt;
        }

        // Movement
        let dx = 0, dy = 0;
        if (Input.left())  dx = -1;
        if (Input.right()) dx = 1;
        if (Input.up())    dy = -1;
        if (Input.down())  dy = 1;
        if (dx !== 0 && dy !== 0) {
            dx *= 0.707;
            dy *= 0.707;
        }
        this.x += dx * this.speed * dt;
        this.y += dy * this.speed * dt;

        const hw = (16 * SCALE) / 2;
        const hh = (24 * SCALE) / 2;
        this.x = clamp(this.x, hw, CANVAS_W - hw);
        this.y = clamp(this.y, hh, CANVAS_H - hh);

        // Animation
        this.animTimer += dt;
        if (this.animTimer >= this.animSpeed) {
            this.animTimer -= this.animSpeed;
            this.animFrame = (this.animFrame + 1) % SPRITES.ship.count;
        }

        // Firing
        this.fireCooldown -= dt;
        if (Input.fire() && this.fireCooldown <= 0) {
            this._shoot();
            this.fireCooldown = this.fireRate;
        }
    },

    _shoot() {
        const hh = (24 * SCALE) / 2;
        const bulletY = this.y - hh;

        if (this.weaponLevel === 0) {
            Bullets.spawnPlayerBullet(this.x, bulletY);
        } else if (this.weaponLevel === 1) {
            Bullets.spawnPlayerBullet(this.x - 10, bulletY);
            Bullets.spawnPlayerBullet(this.x + 10, bulletY);
        } else {
            Bullets.spawnPlayerBullet(this.x - 14, bulletY);
            Bullets.spawnPlayerBullet(this.x, bulletY - 8);
            Bullets.spawnPlayerBullet(this.x + 14, bulletY);
        }
        Audio.play('laser');
    },

    die() {
        // Shield absorbs one hit
        if (this.hasShield) {
            this.hasShield = false;
            this.invincibleTimer = 0.5;
            Audio.play('hit');
            return;
        }
        this.alive = false;
        this.lives--;
        this.respawnTimer = 1.5;
        Explosions.spawn(this.x, this.y, 'large');
        Audio.play('playerDeath');
    },

    draw(ctx) {
        if (!this.alive) return;

        if (this.invincibleTimer > 0 && Math.floor(this.invincibleTimer * 10) % 2 === 0) {
            return;
        }

        drawFrame(ctx, 'ship', this.animFrame, this.x, this.y, SCALE);

        // Draw shield bubble
        if (this.hasShield) {
            ctx.save();
            ctx.strokeStyle = 'rgba(100, 200, 255, 0.6)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(this.x, this.y, 30, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = 'rgba(100, 200, 255, 0.1)';
            ctx.fill();
            ctx.restore();
        }
    },

    getHitRect() {
        return {
            x: this.x - this.hitW / 2,
            y: this.y - this.hitH / 2,
            w: this.hitW,
            h: this.hitH,
        };
    },

    isInvincible() {
        return this.invincibleTimer > 0;
    }
};
