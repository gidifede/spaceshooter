const Audio = {
    sounds: {},
    music: null,
    musicVolume: 0.4,
    sfxVolume: 0.6,
    _ctx: null,

    _getContext() {
        if (!this._ctx) {
            this._ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        return this._ctx;
    },

    init() {
        // Preload all sound effects
        this.sounds = {
            laser:       this._createAudio('assets/sounds/explosion.wav', this.sfxVolume * 0.3), // reuse as laser
            explosion:   this._createAudio('assets/sounds/explosion.wav', this.sfxVolume),
            hit:         this._createAudio('assets/sounds/hit.wav', this.sfxVolume),
            playerDeath: this._createAudio('assets/sounds/player-death.wav', this.sfxVolume),
            powerup:     this._createAudio('assets/sounds/powerup.wav', this.sfxVolume),
        };
    },

    _createAudio(src, volume) {
        // Create a pool of audio elements to allow overlapping sounds
        const pool = [];
        for (let i = 0; i < 4; i++) {
            const a = new window.Audio(src);
            a.volume = volume;
            pool.push(a);
        }
        return { pool, index: 0 };
    },

    play(name) {
        const entry = this.sounds[name];
        if (!entry) return;
        const a = entry.pool[entry.index];
        a.currentTime = 0;
        a.play().catch(() => {}); // ignore autoplay restrictions
        entry.index = (entry.index + 1) % entry.pool.length;
    },

    playMusic(trackName) {
        this.stopMusic();
        const tracks = {
            level1: 'assets/music/level1.wav',
            level2: 'assets/music/level2.wav',
            level3: 'assets/music/level3.wav',
            title:  'assets/music/title.wav',
            ending: 'assets/music/ending.wav',
        };
        const src = tracks[trackName];
        if (!src) return;

        this.music = new window.Audio(src);
        this.music.volume = this.musicVolume;
        this.music.loop = true;
        this.music.play().catch(() => {});
    },

    stopMusic() {
        if (this.music) {
            this.music.pause();
            this.music.currentTime = 0;
            this.music = null;
        }
    },

    // Resume AudioContext on first user interaction
    resume() {
        if (this._ctx && this._ctx.state === 'suspended') {
            this._ctx.resume();
        }
    }
};
