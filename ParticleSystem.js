class Particle {
    constructor(x, y) {
        this.originX = x;
        this.originY = y;
        this.x = x;
        this.y = y;
        this.vx = 0;
        this.vy = 0;
        this.friction = 0.95;
        this.spring = 0.02;
        this.size = Math.random() * 2 + 1;
        this.color = `hsl(${Math.random() * 60 + 180}, 80%, 60%)`;
    }

    update(interaction, width, height) {
        // Return to origin
        const dxOrigin = this.originX - this.x;
        const dyOrigin = this.originY - this.y;
        this.vx += dxOrigin * this.spring;
        this.vy += dyOrigin * this.spring;

        // Interaction
        if (interaction.active) {
            const dx = interaction.x - this.x;
            const dy = interaction.y - this.y;
            const distSq = dx * dx + dy * dy;
            const radiusSq = interaction.radius * interaction.radius;

            if (distSq < radiusSq) {
                const dist = Math.sqrt(distSq);
                const force = (radiusSq - distSq) / radiusSq;
                const angle = Math.atan2(dy, dx);
                
                // Whirlpool effect
                this.vx += Math.cos(angle + Math.PI / 2) * force * 5;
                this.vy += Math.sin(angle + Math.PI / 2) * force * 5;
                
                // Repulsion/Attraction mix
                this.vx -= Math.cos(angle) * force * 2;
                this.vy -= Math.sin(angle) * force * 2;
            }
        }

        this.vx *= this.friction;
        this.vy *= this.friction;
        this.x += this.vx;
        this.y += this.vy;
    }

    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

export class ParticleSystem {
    constructor(width, height) {
        this.particles = [];
        this.width = width;
        this.height = height;
        this.init();
    }

    init() {
        this.particles = [];
        const gap = 15;
        for (let y = 0; y < this.height; y += gap) {
            for (let x = 0; x < this.width; x += gap) {
                this.particles.push(new Particle(x, y));
            }
        }
    }

    resize(width, height) {
        this.width = width;
        this.height = height;
        this.init();
    }

    update(interaction) {
        for (const p of this.particles) {
            p.update(interaction, this.width, this.height);
        }
    }

    draw(ctx) {
        for (const p of this.particles) {
            p.draw(ctx);
        }
    }
}