const Explosions = {
    list: [],

    FRAME_DURATION: 0.08,

    init() {
        this.list = [];
    },

    spawn(x, y, type) {
        // type: 'small', 'large', 'big', 'boss'
        let spriteKey;
        if (type === 'boss')       spriteKey = 'explosionBoss';
        else if (type === 'big')   spriteKey = 'explosionBig';
        else if (type === 'large') spriteKey = 'explosionLarge';
        else                       spriteKey = 'explosion';

        const def = SPRITES[spriteKey];
        const scale = (type === 'boss' || type === 'big') ? SCALE * 1.5 : SCALE;

        this.list.push({
            x, y,
            spriteKey,
            scale,
            frame: 0,
            maxFrames: def.count,
            timer: 0,
        });
    },

    update(dt) {
        for (let i = this.list.length - 1; i >= 0; i--) {
            const e = this.list[i];
            e.timer += dt;
            if (e.timer >= this.FRAME_DURATION) {
                e.timer -= this.FRAME_DURATION;
                e.frame++;
                if (e.frame >= e.maxFrames) {
                    this.list.splice(i, 1);
                }
            }
        }
    },

    draw(ctx) {
        for (const e of this.list) {
            drawFrame(ctx, e.spriteKey, e.frame, e.x, e.y, e.scale);
        }
    }
};
