import { ParticleSystem } from './ParticleSystem.js';
import { AudioManager } from './AudioManager.js';

class App {
    constructor() {
        this.canvas = document.getElementById('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = null;
        this.audio = new AudioManager();
        
        this.interaction = {
            active: false,
            x: 0,
            y: 0,
            radius: 150
        };

        this.init();
    }

    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());

        this.particles = new ParticleSystem(this.canvas.width, this.canvas.height);

        this.setupInteractions();
        this.animate();
        
        // Start audio on first interaction
        const startAudio = () => {
            this.audio.startBackground();
            window.removeEventListener('touchstart', startAudio);
            window.removeEventListener('mousedown', startAudio);
        };
        window.addEventListener('touchstart', startAudio);
        window.addEventListener('mousedown', startAudio);
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        if (this.particles) {
            this.particles.resize(this.canvas.width, this.canvas.height);
        }
    }

    setupInteractions() {
        const updatePos = (e) => {
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            this.interaction.x = clientX;
            this.interaction.y = clientY;
        };

        const onStart = (e) => {
            this.interaction.active = true;
            updatePos(e);
            this.audio.playEffect();
        };

        const onMove = (e) => {
            if (this.interaction.active) {
                updatePos(e);
            }
        };

        const onEnd = () => {
            this.interaction.active = false;
        };

        window.addEventListener('mousedown', onStart);
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onEnd);

        window.addEventListener('touchstart', onStart);
        window.addEventListener('touchmove', onMove);
        window.addEventListener('touchend', onEnd);
    }

    animate() {
        // Subtle trail effect
        this.ctx.fillStyle = 'rgba(5, 5, 5, 0.15)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.update(this.interaction);
        this.particles.draw(this.ctx);

        requestAnimationFrame(() => this.animate());
    }
}

new App();