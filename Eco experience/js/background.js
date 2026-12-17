
const EcoBackground = {
    fireflies: [],
    bgCanvas: null,
    bgContext: null,
    globeCanvas: null,
    globeContext: null,
    animationFrame: null,

    init() {
        this.bgCanvas = document.getElementById("bg");
        this.globeCanvas = document.getElementById("globe");

        if (this.bgCanvas) {
            this.bgContext = this.bgCanvas.getContext("2d");
            this.resizeBackground();
            this.createFireflies();
        }

        if (this.globeCanvas) {
            this.globeContext = this.globeCanvas.getContext("2d");
            this.resizeGlobe();
        }

        window.addEventListener("resize", () => {
            this.resizeBackground();
            this.resizeGlobe();
        });

        this.animate();
    },

    resizeBackground() {
        if (!this.bgCanvas || !this.bgContext) return;

        const ratio = Math.min(window.devicePixelRatio || 1, 2);

        this.bgCanvas.width = window.innerWidth * ratio;
        this.bgCanvas.height = window.innerHeight * ratio;

        this.bgCanvas.style.width = `${window.innerWidth}px`;
        this.bgCanvas.style.height = `${window.innerHeight}px`;

        this.bgContext.setTransform(ratio, 0, 0, ratio, 0, 0);

        this.createFireflies();
    },

    createFireflies() {
        if (!this.bgCanvas) return;

        const amount = Math.min(
            65,
            Math.max(22, Math.floor(window.innerWidth / 18))
        );

        this.fireflies = Array.from({ length: amount }, () => ({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            radius: Math.random() * 2 + 0.5,
            speedX: (Math.random() - 0.5) * 0.35,
            speedY: (Math.random() - 0.5) * 0.35,
            phase: Math.random() * Math.PI * 2,
            glow: Math.random() * 0.5 + 0.3
        }));
    },

    drawFireflies(time) {
        if (!this.bgContext) return;

        const ctx = this.bgContext;
        const width = window.innerWidth;
        const height = window.innerHeight;

        ctx.clearRect(0, 0, width, height);

        this.fireflies.forEach(fly => {
            fly.x += fly.speedX;
            fly.y += fly.speedY;

            if (fly.x < -10) fly.x = width + 10;
            if (fly.x > width + 10) fly.x = -10;
            if (fly.y < -10) fly.y = height + 10;
            if (fly.y > height + 10) fly.y = -10;

            const pulse = (
                Math.sin(time * 0.0015 + fly.phase) + 1
            ) / 2;

            const alpha = 0.15 + pulse * fly.glow;

            ctx.beginPath();
            ctx.arc(fly.x, fly.y, fly.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(181, 184, 138, ${alpha})`;
            ctx.shadowBlur = 12 + pulse * 10;
            ctx.shadowColor = "rgba(181, 184, 138, 0.8)";
            ctx.fill();
        });

        ctx.shadowBlur = 0;
    },

    resizeGlobe() {
        if (!this.globeCanvas || !this.globeContext) return;

        const rect = this.globeCanvas.getBoundingClientRect();
        const ratio = Math.min(window.devicePixelRatio || 1, 2);

        const width = Math.max(1, rect.width);
        const height = Math.max(1, rect.height);

        this.globeCanvas.width = width * ratio;
        this.globeCanvas.height = height * ratio;

        this.globeContext.setTransform(ratio, 0, 0, ratio, 0, 0);
    },

    drawGlobe(time) {
        if (!this.globeContext || !this.globeCanvas) return;

        const ctx = this.globeContext;
        const rect = this.globeCanvas.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        if (!width || !height) return;

        ctx.clearRect(0, 0, width, height);

        const radius = Math.min(width, height) * 0.39;
        const centerX = width / 2;
        const centerY = height / 2;

        const rotation = time * 0.00012;

        const atmosphere = ctx.createRadialGradient(
            centerX,
            centerY,
            radius * 0.7,
            centerX,
            centerY,
            radius * 1.45
        );

        atmosphere.addColorStop(0, "rgba(145, 169, 138, 0.13)");
        atmosphere.addColorStop(0.65, "rgba(145, 169, 138, 0.04)");
        atmosphere.addColorStop(1, "rgba(145, 169, 138, 0)");

        ctx.beginPath();
        ctx.arc(centerX, centerY, radius * 1.45, 0, Math.PI * 2);
        ctx.fillStyle = atmosphere;
        ctx.fill();

        const ocean = ctx.createRadialGradient(
            centerX - radius * 0.35,
            centerY - radius * 0.4,
            radius * 0.05,
            centerX + radius * 0.2,
            centerY + radius * 0.2,
            radius * 1.2
        );

        ocean.addColorStop(0, "#376D50");
        ocean.addColorStop(0.55, "#17442E");
        ocean.addColorStop(1, "#071B12");

        ctx.save();

        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fillStyle = ocean;
        ctx.fill();

        ctx.clip();

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(rotation);

        this.drawContinents(ctx, radius);

        ctx.restore();

        const longitudeLines = 6;

        for (let i = 0; i < longitudeLines; i++) {
            const angle = (Math.PI / longitudeLines) * i;

            ctx.beginPath();
            ctx.ellipse(
                centerX,
                centerY,
                Math.abs(Math.cos(angle)) * radius,
                radius,
                0,
                0,
                Math.PI * 2
            );

            ctx.strokeStyle = "rgba(190, 210, 165, 0.12)";
            ctx.lineWidth = 1;
            ctx.stroke();
        }

        for (let i = -2; i <= 2; i++) {
            const y = centerY + i * radius * 0.3;

            ctx.beginPath();
            ctx.ellipse(
                centerX,
                y,
                Math.sqrt(
                    Math.max(
                        0,
                        radius * radius -
                        Math.pow(y - centerY, 2)
                    )
                ),
                radius * 0.08,
                0,
                0,
                Math.PI * 2
            );

            ctx.strokeStyle = "rgba(190, 210, 165, 0.1)";
            ctx.lineWidth = 1;
            ctx.stroke();
        }

        const shadow = ctx.createLinearGradient(
            centerX - radius,
            centerY,
            centerX + radius,
            centerY
        );

        shadow.addColorStop(0, "rgba(0, 0, 0, 0.02)");
        shadow.addColorStop(0.55, "rgba(0, 0, 0, 0.02)");
        shadow.addColorStop(1, "rgba(0, 0, 0, 0.48)");

        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fillStyle = shadow;
        ctx.fill();

        ctx.restore();

        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(181, 184, 138, 0.55)";
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 18;
        ctx.shadowColor = "rgba(145, 169, 138, 0.35)";
        ctx.stroke();
        ctx.shadowBlur = 0;

        this.drawOrbitingDot(
            ctx,
            centerX,
            centerY,
            radius * 1.17,
            time
        );
    },

    drawContinents(ctx, radius) {
        const continents = [
            [
                [-0.78, -0.65], [-0.57, -0.82], [-0.31, -0.77],
                [-0.18, -0.57], [-0.34, -0.38], [-0.48, -0.22],
                [-0.56, 0.02], [-0.72, -0.12], [-0.84, -0.38]
            ],
            [
                [-0.48, 0.05], [-0.28, 0.12], [-0.19, 0.34],
                [-0.28, 0.58], [-0.37, 0.86], [-0.49, 0.68],
                [-0.55, 0.35]
            ],
            [
                [-0.08, -0.72], [0.16, -0.81], [0.36, -0.7],
                [0.51, -0.54], [0.73, -0.48], [0.84, -0.28],
                [0.65, -0.12], [0.43, -0.18], [0.28, -0.02],
                [0.05, -0.15], [-0.12, -0.4]
            ],
            [
                [0.12, -0.02], [0.35, 0.02], [0.48, 0.22],
                [0.39, 0.5], [0.22, 0.76], [0.06, 0.56],
                [-0.02, 0.28]
            ],
            [
                [0.64, 0.53], [0.82, 0.45], [0.91, 0.62],
                [0.76, 0.78], [0.61, 0.69]
            ]
        ];

        continents.forEach(points => {
            ctx.beginPath();

            points.forEach(([x, y], index) => {
                const px = x * radius;
                const py = y * radius;

                if (index === 0) {
                    ctx.moveTo(px, py);
                } else {
                    ctx.lineTo(px, py);
                }
            });

            ctx.closePath();

            ctx.fillStyle = "#77966C";
            ctx.fill();

            ctx.strokeStyle = "rgba(194, 207, 148, 0.3)";
            ctx.lineWidth = 1;
            ctx.stroke();
        });

        const landGlow = ctx.createRadialGradient(
            -radius * 0.25,
            -radius * 0.35,
            radius * 0.1,
            -radius * 0.25,
            -radius * 0.35,
            radius * 0.9
        );

        landGlow.addColorStop(0, "rgba(205, 215, 157, 0.16)");
        landGlow.addColorStop(1, "rgba(205, 215, 157, 0)");

        ctx.fillStyle = landGlow;
        ctx.fillRect(
            -radius,
            -radius,
            radius * 2,
            radius * 2
        );
    },

    drawOrbitingDot(ctx, x, y, radius, time) {
        const angle = time * 0.00035;

        const dotX = x + Math.cos(angle) * radius;
        const dotY = y + Math.sin(angle) * radius * 0.42;

        ctx.beginPath();
        ctx.arc(dotX, dotY, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#B5B88A";
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#B5B88A";
        ctx.fill();
        ctx.shadowBlur = 0;
    },

    animate(time = 0) {
        this.drawFireflies(time);
        this.drawGlobe(time);

        this.animationFrame = requestAnimationFrame(
            nextTime => this.animate(nextTime)
        );
    }
};

document.addEventListener("DOMContentLoaded", () => {
    EcoBackground.init();
});

window.EcoBackground = EcoBackground;
