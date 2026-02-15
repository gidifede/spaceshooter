(async function () {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');

    ctx.imageSmoothingEnabled = false;

    Input.init();

    await loadAllAssets();

    Game.start();

    // Unlock audio on first user interaction (browser autoplay policy)
    const unlockAudio = () => {
        Audio.resume();
        if (Audio.music) Audio.music.play().catch(() => {});
        document.removeEventListener('keydown', unlockAudio);
        document.removeEventListener('click', unlockAudio);
    };
    document.addEventListener('keydown', unlockAudio);
    document.addEventListener('click', unlockAudio);

    let lastTime = performance.now();

    function gameLoop(now) {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        Game.update(dt);
        Game.draw(ctx);

        requestAnimationFrame(gameLoop);
    }

    requestAnimationFrame(gameLoop);
})();
