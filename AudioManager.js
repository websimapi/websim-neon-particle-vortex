export class AudioManager {
    constructor() {
        this.ctx = null;
        this.bgSource = null;
        this.effectBuffer = null;
        this.started = false;
    }

    async init() {
        if (this.ctx) return;
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        
        // Load background
        try {
            const bgResponse = await fetch('bg_hum.mp3');
            const bgData = await bgResponse.arrayBuffer();
            const bgBuffer = await this.ctx.decodeAudioData(bgData);
            
            this.bgSource = this.ctx.createBufferSource();
            this.bgSource.buffer = bgBuffer;
            this.bgSource.loop = true;
            
            const gain = this.ctx.createGain();
            gain.gain.value = 0.3;
            this.bgSource.connect(gain);
            gain.connect(this.ctx.destination);
        } catch (e) {
            console.error("Audio error", e);
        }

        // Load effect
        try {
            const effectResponse = await fetch('sparkle.mp3');
            const effectData = await effectResponse.arrayBuffer();
            this.effectBuffer = await this.ctx.decodeAudioData(effectData);
        } catch (e) {
            console.error("Effect error", e);
        }
    }

    async startBackground() {
        if (this.started) return;
        await this.init();
        if (this.bgSource) {
            this.bgSource.start(0);
            this.started = true;
        }
    }

    playEffect() {
        if (!this.ctx || !this.effectBuffer) return;
        const source = this.ctx.createBufferSource();
        source.buffer = this.effectBuffer;
        
        const gain = this.ctx.createGain();
        gain.gain.value = 0.2;
        source.connect(gain);
        gain.connect(this.ctx.destination);
        
        source.start(0);
    }
}