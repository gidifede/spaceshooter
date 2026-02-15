const Game = {
    // States: 'title', 'levelIntro', 'playing', 'boss', 'bossDefeated', 'gameover', 'victory'
    state: 'title',
    score: 0,
    highScore: 0,
    level: 1,
    maxLevel: 3,
    wavesPerLevel: [12, 14, 16],
    paused: false,
    bossDefeatedTimer: 0,
    levelIntroTimer: 0,
    victoryTimer: 0,

    // Screen shake
    shakeAmount: 0,
    shakeDecay: 8,

    // Hit flash
    flashAlpha: 0,

    // Level difficulty multipliers
    levelConfig: {
        1: { speedMult: 1.0, spawnInterval: 1.2, minInterval: 0.5 },
        2: { speedMult: 1.3, spawnInterval: 1.0, minInterval: 0.35 },
        3: { speedMult: 1.6, spawnInterval: 0.8, minInterval: 0.25 },
    },

    start() {
        // Called once at boot
        this.highScore = parseInt(localStorage.getItem('spaceShooterHighScore') || '0', 10);
        this.state = 'title';
        Audio.init();
        Audio.playMusic('title');
        Background.init();
    },

    init() {
        this.state = 'levelIntro';
        this.score = 0;
        this.level = 1;
        this.paused = false;
        this.bossDefeatedTimer = 0;
        this.levelIntroTimer = 2.5;
        this.shakeAmount = 0;
        this.flashAlpha = 0;
        Background.init();
        Player.init();
        Bullets.init();
        Enemies.init();
        Explosions.init();
        Powerups.init();
        Boss.init();
        this._applyLevelConfig();
        Audio.playMusic('level1');
    },

    _applyLevelConfig() {
        const cfg = this.levelConfig[this.level] || this.levelConfig[3];
        Enemies.speedMult = cfg.speedMult;
        Enemies.spawnInterval = cfg.spawnInterval;
        Enemies.minInterval = cfg.minInterval;
        Background.setLevel(this.level);
    },

    _saveHighScore() {
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('spaceShooterHighScore', String(this.highScore));
        }
    },

    shake(amount) {
        this.shakeAmount = Math.max(this.shakeAmount, amount);
    },

    flash() {
        this.flashAlpha = 0.4;
    },

    update(dt) {
        // Decay screen shake & flash
        if (this.shakeAmount > 0) this.shakeAmount = Math.max(0, this.shakeAmount - this.shakeDecay * dt);
        if (this.flashAlpha > 0) this.flashAlpha = Math.max(0, this.flashAlpha - 2.0 * dt);

        // --- TITLE ---
        if (this.state === 'title') {
            Background.update(dt);
            if (Input.consumeKey('Enter')) {
                this.init();
            }
            return;
        }

        // --- VICTORY ---
        if (this.state === 'victory') {
            Background.update(dt);
            Explosions.update(dt);
            this.victoryTimer -= dt;
            if (Input.consumeKey('Enter')) {
                this.state = 'title';
                Audio.playMusic('title');
            }
            return;
        }

        // Pause toggle
        if (Input.consumeKey('KeyP')) {
            if (this.state === 'playing' || this.state === 'boss') {
                this.paused = !this.paused;
            }
        }
        if (this.paused) return;

        Background.update(dt);
        Explosions.update(dt);

        // --- LEVEL INTRO ---
        if (this.state === 'levelIntro') {
            this.levelIntroTimer -= dt;
            if (this.levelIntroTimer <= 0) {
                this.state = 'playing';
            }
            return;
        }

        // --- PLAYING ---
        if (this.state === 'playing') {
            Player.update(dt);
            Bullets.update(dt);
            Enemies.update(dt);
            Powerups.update(dt);
            this.checkCollisions();

            const wavesNeeded = this.wavesPerLevel[this.level - 1] || 16;
            if (Enemies.waveCount >= wavesNeeded && Enemies.list.length === 0) {
                this.state = 'boss';
                Enemies.spawningEnabled = false;
                Boss.spawn(this.level);
            }

            if (Player.lives <= 0 && !Player.alive) {
                this._gameOver();
            }

        // --- BOSS ---
        } else if (this.state === 'boss') {
            Player.update(dt);
            Bullets.update(dt);
            Boss.update(dt);
            Powerups.update(dt);
            this.checkCollisions();
            this.checkBossCollisions();

            if (Player.lives <= 0 && !Player.alive) {
                this._gameOver();
            }

        // --- BOSS DEFEATED ---
        } else if (this.state === 'bossDefeated') {
            Bullets.update(dt);
            this.bossDefeatedTimer -= dt;
            if (this.bossDefeatedTimer <= 0) {
                this.score += 2000 * this.level;
                if (this.level >= this.maxLevel) {
                    this._victory();
                } else {
                    this._nextLevel();
                }
            }

        // --- GAME OVER ---
        } else if (this.state === 'gameover') {
            if (Input.consumeKey('Enter')) {
                this.init();
            }
            if (Input.consumeKey('Escape')) {
                this.state = 'title';
                Audio.playMusic('title');
            }
        }
    },

    _gameOver() {
        this.state = 'gameover';
        this._saveHighScore();
        Audio.stopMusic();
        Audio.play('playerDeath');
    },

    _victory() {
        this.state = 'victory';
        this._saveHighScore();
        this.victoryTimer = 1.0;
        Audio.playMusic('ending');
    },

    _nextLevel() {
        this.level++;
        this.state = 'levelIntro';
        this.levelIntroTimer = 2.5;
        Enemies.init();
        Bullets.init();
        Powerups.init();
        Boss.init();
        this._applyLevelConfig();
        const musicTrack = 'level' + this.level;
        Audio.playMusic(musicTrack);
    },

    checkCollisions() {
        if (!Player.alive) return;
        const pr = Player.getHitRect();

        // Player bullets vs enemies
        for (let bi = Bullets.playerBullets.length - 1; bi >= 0; bi--) {
            const b = Bullets.playerBullets[bi];
            const br = Bullets.getPlayerBulletRect(b);

            for (let ei = Enemies.list.length - 1; ei >= 0; ei--) {
                const e = Enemies.list[ei];
                const er = Enemies.getHitRect(e);

                if (rectsOverlap(br.x, br.y, br.w, br.h, er.x, er.y, er.w, er.h)) {
                    e.hp--;
                    Bullets.playerBullets.splice(bi, 1);
                    Audio.play('hit');

                    if (e.hp <= 0) {
                        const explType = e.type === 'big' ? 'big' : e.type === 'medium' ? 'large' : 'small';
                        Explosions.spawn(e.x, e.y, explType);
                        Audio.play('explosion');
                        this.score += e.def.score;
                        Powerups.trySpawn(e.x, e.y);
                        Enemies.list.splice(ei, 1);
                        this.shake(e.type === 'big' ? 4 : 2);
                    }
                    break;
                }
            }
        }

        // Enemies vs player
        if (!Player.isInvincible()) {
            for (let ei = Enemies.list.length - 1; ei >= 0; ei--) {
                const e = Enemies.list[ei];
                const er = Enemies.getHitRect(e);

                if (rectsOverlap(pr.x, pr.y, pr.w, pr.h, er.x, er.y, er.w, er.h)) {
                    Explosions.spawn(e.x, e.y, 'small');
                    Enemies.list.splice(ei, 1);
                    Player.die();
                    this.shake(6);
                    this.flash();
                    break;
                }
            }
        }

        // Enemy bullets vs player
        if (!Player.isInvincible() && Player.alive) {
            for (let bi = Bullets.enemyBullets.length - 1; bi >= 0; bi--) {
                const b = Bullets.enemyBullets[bi];
                const br = Bullets.getEnemyBulletRect(b);

                if (rectsOverlap(pr.x, pr.y, pr.w, pr.h, br.x, br.y, br.w, br.h)) {
                    Bullets.enemyBullets.splice(bi, 1);
                    Player.die();
                    this.shake(6);
                    this.flash();
                    break;
                }
            }
        }

        // Player vs powerups
        if (Player.alive) {
            for (let i = Powerups.list.length - 1; i >= 0; i--) {
                const p = Powerups.list[i];
                const prect = Powerups.getHitRect(p);

                if (rectsOverlap(pr.x, pr.y, pr.w, pr.h, prect.x, prect.y, prect.w, prect.h)) {
                    Player.applyPowerup(p.type);
                    Powerups.list.splice(i, 1);
                }
            }
        }
    },

    checkBossCollisions() {
        if (!Boss.alive || !Boss.active) return;

        const br = Boss.getHitRect();

        for (let bi = Bullets.playerBullets.length - 1; bi >= 0; bi--) {
            const b = Bullets.playerBullets[bi];
            const bRect = Bullets.getPlayerBulletRect(b);

            if (rectsOverlap(bRect.x, bRect.y, bRect.w, bRect.h, br.x, br.y, br.w, br.h)) {
                Bullets.playerBullets.splice(bi, 1);
                const defeated = Boss.takeDamage();
                if (defeated) {
                    this.state = 'bossDefeated';
                    this.bossDefeatedTimer = 2.5;
                    Bullets.enemyBullets = [];
                    this.shake(12);
                    this.flash();
                }
            }
        }

        if (Player.alive && !Player.isInvincible()) {
            const pr = Player.getHitRect();
            if (rectsOverlap(pr.x, pr.y, pr.w, pr.h, br.x, br.y, br.w, br.h)) {
                Player.die();
                this.shake(6);
                this.flash();
            }
        }
    },

    draw(ctx) {
        ctx.save();

        // Apply screen shake
        if (this.shakeAmount > 0) {
            const sx = (Math.random() - 0.5) * this.shakeAmount * 2;
            const sy = (Math.random() - 0.5) * this.shakeAmount * 2;
            ctx.translate(sx, sy);
        }

        ctx.clearRect(-10, -10, CANVAS_W + 20, CANVAS_H + 20);

        Background.draw(ctx);

        if (this.state === 'title') {
            UI.drawTitle(ctx, this);
        } else if (this.state === 'victory') {
            UI.drawVictory(ctx, this);
        } else {
            Powerups.draw(ctx);
            Bullets.draw(ctx);
            Enemies.draw(ctx);
            Boss.draw(ctx);
            Player.draw(ctx);
            Explosions.draw(ctx);
            UI.draw(ctx, this);

            if (this.state === 'levelIntro') {
                UI.drawLevelIntro(ctx, this);
            }
            if (this.state === 'gameover') {
                UI.drawGameOver(ctx, this);
            }
            if (this.paused) {
                UI.drawPause(ctx);
            }
        }

        // Hit flash overlay
        if (this.flashAlpha > 0) {
            ctx.fillStyle = 'rgba(255, 50, 50, ' + this.flashAlpha + ')';
            ctx.fillRect(-10, -10, CANVAS_W + 20, CANVAS_H + 20);
        }

        ctx.restore();
    }
};
