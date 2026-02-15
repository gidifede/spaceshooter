const Input = {
    keys: {},

    init() {
        window.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
            // Prevent scrolling with game keys
            if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code)) {
                e.preventDefault();
            }
        });
        window.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });
    },

    isDown(code) {
        return !!this.keys[code];
    },

    // For single-press detection (menus)
    consumeKey(code) {
        if (this.keys[code]) {
            this.keys[code] = false;
            return true;
        }
        return false;
    },

    left()  { return this.isDown('ArrowLeft')  || this.isDown('KeyA'); },
    right() { return this.isDown('ArrowRight') || this.isDown('KeyD'); },
    up()    { return this.isDown('ArrowUp')    || this.isDown('KeyW'); },
    down()  { return this.isDown('ArrowDown')  || this.isDown('KeyS'); },
    fire()  { return this.isDown('Space'); },
};
