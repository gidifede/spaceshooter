const UI = {
    _titlePulse: 0,

    draw(ctx, game) {
        ctx.save();
        ctx.fillStyle = '#fff';
        ctx.font = '18px monospace';

        // Score
        ctx.textAlign = 'left';
        ctx.fillText('SCORE ' + game.score, 12, 28);

        // Lives
        ctx.textAlign = 'right';
        ctx.fillText('LIVES ' + Player.lives, CANVAS_W - 12, 28);

        // Weapon level
        if (Player.weaponLevel > 0) {
            ctx.textAlign = 'left';
            ctx.fillStyle = '#4af';
            ctx.font = '14px monospace';
            ctx.fillText('WPN: ' + (Player.weaponLevel === 1 ? 'DOUBLE' : 'TRIPLE'), 12, 48);
        }

        // Shield
        if (Player.hasShield) {
            ctx.textAlign = 'left';
            ctx.fillStyle = '#f64';
            ctx.font = '14px monospace';
            ctx.fillText('SHIELD', 12, 64);
        }

        // Level
        ctx.textAlign = 'center';
        ctx.fillStyle = '#888';
        ctx.font = '14px monospace';
        ctx.fillText('LEVEL ' + game.level, CANVAS_W / 2, 28);

        // High score
        ctx.textAlign = 'right';
        ctx.fillStyle = '#666';
        ctx.font = '12px monospace';
        ctx.fillText('HI ' + game.highScore, CANVAS_W - 12, 48);

        // Boss warning
        if (game.state === 'boss' && Boss.active && Boss.y < Boss.targetY) {
            ctx.fillStyle = '#f44';
            ctx.font = 'bold 28px monospace';
            ctx.textAlign = 'center';
            if (Math.floor(performance.now() / 300) % 2) {
                ctx.fillText('WARNING: BOSS', CANVAS_W / 2, CANVAS_H / 2);
            }
        }

        ctx.restore();
    },

    drawTitle(ctx, game) {
        ctx.save();

        // Dim overlay
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        ctx.textAlign = 'center';

        // Title
        ctx.fillStyle = '#f44';
        ctx.font = 'bold 42px monospace';
        ctx.fillText('SPACE', CANVAS_W / 2, CANVAS_H / 2 - 80);
        ctx.fillText('SHOOTER', CANVAS_W / 2, CANVAS_H / 2 - 35);

        // Subtitle
        ctx.fillStyle = '#888';
        ctx.font = '14px monospace';
        ctx.fillText('A RETRO PIXEL ART GAME', CANVAS_W / 2, CANVAS_H / 2 + 5);

        // High score
        if (game.highScore > 0) {
            ctx.fillStyle = '#fa0';
            ctx.font = '16px monospace';
            ctx.fillText('HIGH SCORE: ' + game.highScore, CANVAS_W / 2, CANVAS_H / 2 + 40);
        }

        // Start prompt (pulsing)
        this._titlePulse += 0.03;
        const alpha = 0.5 + 0.5 * Math.sin(this._titlePulse);
        ctx.fillStyle = 'rgba(255, 255, 255, ' + alpha + ')';
        ctx.font = '18px monospace';
        ctx.fillText('PRESS ENTER TO START', CANVAS_W / 2, CANVAS_H / 2 + 90);

        // Controls
        ctx.fillStyle = '#555';
        ctx.font = '12px monospace';
        ctx.fillText('ARROWS/WASD: MOVE   SPACE: SHOOT   P: PAUSE', CANVAS_W / 2, CANVAS_H - 40);

        ctx.restore();
    },

    drawLevelIntro(ctx, game) {
        ctx.save();

        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        ctx.textAlign = 'center';

        // Level number
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 48px monospace';
        ctx.fillText('LEVEL ' + game.level, CANVAS_W / 2, CANVAS_H / 2 - 20);

        // Subtitle
        const subtitles = ['', 'DEEP SPACE', 'ASTEROID BELT', 'ENEMY HOMEWORLD'];
        ctx.fillStyle = '#888';
        ctx.font = '18px monospace';
        ctx.fillText(subtitles[game.level] || '', CANVAS_W / 2, CANVAS_H / 2 + 20);

        // Ready prompt
        ctx.fillStyle = '#aaa';
        ctx.font = '14px monospace';
        ctx.fillText('GET READY', CANVAS_W / 2, CANVAS_H / 2 + 60);

        ctx.restore();
    },

    drawGameOver(ctx, game) {
        ctx.save();
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        ctx.textAlign = 'center';

        ctx.fillStyle = '#f44';
        ctx.font = 'bold 40px monospace';
        ctx.fillText('GAME OVER', CANVAS_W / 2, CANVAS_H / 2 - 60);

        ctx.fillStyle = '#fff';
        ctx.font = '22px monospace';
        ctx.fillText('SCORE: ' + game.score, CANVAS_W / 2, CANVAS_H / 2 - 15);

        // New high score?
        if (game.score >= game.highScore && game.score > 0) {
            ctx.fillStyle = '#fa0';
            ctx.font = 'bold 16px monospace';
            ctx.fillText('NEW HIGH SCORE!', CANVAS_W / 2, CANVAS_H / 2 + 15);
        }

        ctx.fillStyle = '#aaa';
        ctx.font = '16px monospace';
        ctx.fillText('ENTER: Retry', CANVAS_W / 2, CANVAS_H / 2 + 55);
        ctx.fillText('ESC: Title Screen', CANVAS_W / 2, CANVAS_H / 2 + 80);

        ctx.restore();
    },

    drawVictory(ctx, game) {
        ctx.save();

        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        ctx.textAlign = 'center';

        // Victory title
        ctx.fillStyle = '#fa0';
        ctx.font = 'bold 36px monospace';
        ctx.fillText('VICTORY!', CANVAS_W / 2, CANVAS_H / 2 - 70);

        // Message
        ctx.fillStyle = '#fff';
        ctx.font = '16px monospace';
        ctx.fillText('You saved the galaxy!', CANVAS_W / 2, CANVAS_H / 2 - 30);

        // Score
        ctx.font = '22px monospace';
        ctx.fillText('FINAL SCORE: ' + game.score, CANVAS_W / 2, CANVAS_H / 2 + 10);

        // High score
        if (game.score >= game.highScore) {
            ctx.fillStyle = '#fa0';
            ctx.font = 'bold 16px monospace';
            ctx.fillText('NEW HIGH SCORE!', CANVAS_W / 2, CANVAS_H / 2 + 40);
        }

        // Prompt
        this._titlePulse += 0.03;
        const alpha = 0.5 + 0.5 * Math.sin(this._titlePulse);
        ctx.fillStyle = 'rgba(170, 170, 170, ' + alpha + ')';
        ctx.font = '16px monospace';
        ctx.fillText('PRESS ENTER', CANVAS_W / 2, CANVAS_H / 2 + 80);

        ctx.restore();
    },

    drawPause(ctx) {
        ctx.save();
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        ctx.textAlign = 'center';
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 36px monospace';
        ctx.fillText('PAUSED', CANVAS_W / 2, CANVAS_H / 2);

        ctx.fillStyle = '#aaa';
        ctx.font = '16px monospace';
        ctx.fillText('Press P to resume', CANVAS_W / 2, CANVAS_H / 2 + 40);

        ctx.restore();
    }
};
