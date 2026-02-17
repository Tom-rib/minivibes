class UI3D {
    constructor() {
        this.elapsedTime = 0;
        this.isRunning = true;
        this.bestTime = localStorage.getItem('bestTime3D') ? parseFloat(localStorage.getItem('bestTime3D')) : null;
        this.hudElement = document.getElementById('hud');
        this.currentCircuit = 1;
    }

    update(dt, isFinished) {
        if (isFinished) {
            this.isRunning = false;
            if (!this.bestTime || this.elapsedTime < this.bestTime) {
                this.bestTime = this.elapsedTime;
                localStorage.setItem('bestTime3D', this.elapsedTime.toString());
            }
        } else if (this.isRunning) {
            this.elapsedTime += dt;
        }
    }

    reset() {
        this.elapsedTime = 0;
        this.isRunning = true;
    }

    setCircuit(id) {
        this.currentCircuit = id;
    }

    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        const centiseconds = Math.floor((seconds % 1) * 100);
        return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
    }

    render(player, isFinished, gameState) {
        let html = '';

        if (gameState === 'menu') {
            html += `<div style="position: absolute; top: 30%; left: 50%; transform: translate(-50%, -50%); text-align: center; font-size: 48px; color: #FFF;">TRACKMANIA 3D</div>`;
            html += `<div style="position: absolute; top: 45%; left: 50%; transform: translate(-50%, -50%); text-align: center; font-size: 32px; color: #FFD700;">SELECT CIRCUIT</div>`;
            html += `<div style="position: absolute; top: 55%; left: 50%; transform: translate(-50%, -50%); text-align: center; font-size: 24px;">Press <b>1</b> for Circuit 1</div>`;
            html += `<div style="position: absolute; top: 62%; left: 50%; transform: translate(-50%, -50%); text-align: center; font-size: 24px;">Press <b>2</b> for Circuit 2</div>`;
            html += `<div style="position: absolute; top: 69%; left: 50%; transform: translate(-50%, -50%); text-align: center; font-size: 24px;">Press <b>3</b> for Circuit 3</div>`;
            html += `<div style="position: absolute; bottom: 40px; left: 50%; transform: translate(-50%, 0); text-align: center; font-size: 20px; color: #888;">Press <b>ENTER</b> to start</div>`;

            const circuitNames = ['LINEAR', 'ZIGZAG', 'FIGURE-8'];
            html += `<div style="position: absolute; top: 80%; left: 50%; transform: translate(-50%, -50%); text-align: center; font-size: 18px; color: #AAA;">Current: CIRCUIT ${this.currentCircuit} (${circuitNames[this.currentCircuit - 1]})</div>`;
        } else {
            html += `<div class="hud-item" style="position: absolute; top: 20px; left: 20px;">CIRCUIT ${this.currentCircuit}</div>`;
            html += `<div class="hud-item" style="position: absolute; top: 50px; left: 20px;">TIME: ${this.formatTime(this.elapsedTime)}</div>`;
            html += `<div class="hud-item" style="position: absolute; top: 20px; left: 50%; transform: translate(-50%, 0);">SPEED: ${Math.round(player.speed)}</div>`;

            if (this.bestTime !== null) {
                html += `<div class="hud-item" style="position: absolute; top: 20px; right: 20px;">BEST: ${this.formatTime(this.bestTime)}</div>`;
            } else {
                html += `<div class="hud-item" style="position: absolute; top: 20px; right: 20px;">BEST: --:--.--.
</div>`;
            }
        }

        if (isFinished && gameState !== 'menu') {
            html += `<div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 72px; color: #00FF00; font-weight: bold; text-shadow: 0 0 20px #00FF00;">FINISHED!</div>`;
            html += `<div style="position: absolute; top: 60%; left: 50%; transform: translate(-50%, -50%); font-size: 24px; color: #FFF;">Time: ${this.formatTime(this.elapsedTime)}</div>`;
            html += `<div style="position: absolute; top: 68%; left: 50%; transform: translate(-50%, -50%); font-size: 20px; color: #AAA;">Press <b>R</b> to restart or <b>ESC</b> to menu</div>`;
        }

        this.hudElement.innerHTML = html;
    }
}

window.UI3D = UI3D;

