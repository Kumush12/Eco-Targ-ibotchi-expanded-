
(() => {
  "use strict";

  const init = () => {
    const canvas = document.getElementById("storm-canvas");
    const modal = document.getElementById("storm-modal");
    const startButton = document.getElementById("game-start");
    const overlay = document.getElementById("game-overlay");

    if (!canvas || !startButton || !overlay || canvas.dataset.ready === "true") return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.dataset.ready = "true";

    const seedDisplay = document.getElementById("game-seeds");
    const livesDisplay = document.getElementById("game-lives");
    const distanceDisplay = document.getElementById("game-distance");

    const leftButton = document.getElementById("game-left");
    const rightButton = document.getElementById("game-right");
    const jumpButton = document.getElementById("game-jump");

    const BEST_KEY = "eco-targibot-rescue-best-v1";
    const XP_KEY = "eco-targibot-rescue-first-completion";

    let width = 800;
    let height = 420;
    let dpr = 1;
    let raf = 0;
    let lastTime = 0;
    let running = false;
    let paused = false;
    let gameOver = false;
    let initialized = false;
    let score = 0;
    let distance = 0;
    let lives = 3;
    let level = 1;
    let speed = 270;
    let spawnTimer = 0;
    let seedTimer = 0;
    let invulnerable = 0;
    let groundY = 350;
    let best = 0;
    let xpAwarded = false;
    let particles = [];
    let objects = [];
    let clouds = [];
    let trees = [];
    let animationTime = 0;

    const input = {
      left: false,
      right: false,
      jump: false
    };

    const player = {
      x: 115,
      y: 0,
      width: 38,
      height: 48,
      velocityY: 0,
      onGround: true,
      jumpPower: 650,
      walkTime: 0
    };

    const random = (min, max) => Math.random() * (max - min) + min;

    const readBest = () => {
      try {
        best = Number(localStorage.getItem(BEST_KEY)) || 0;
      } catch {
        best = 0;
      }
    };

    const saveBest = () => {
      try {
        localStorage.setItem(BEST_KEY, String(best));
      } catch {}
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();

      width = Math.max(320, rect.width || 800);
      height = Math.max(260, rect.height || 420);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      groundY = height - Math.max(65, height * 0.16);

      if (!initialized) {
        player.y = groundY - player.height;
        initialized = true;
      } else if (player.onGround) {
        player.y = groundY - player.height;
      }

      createScenery();
      draw();
    };

    const createScenery = () => {
      clouds = [];
      trees = [];

      for (let i = 0; i < 6; i++) {
        clouds.push({
          x: random(0, width),
          y: random(35, height * 0.36),
          size: random(22, 45),
          speed: random(5, 13)
        });
      }

      for (let i = 0; i < 12; i++) {
        trees.push({
          x: i * (width / 8) + random(-20, 20),
          size: random(35, 85),
          layer: random(0.2, 0.6)
        });
      }
    };

    const updateStats = () => {
      if (seedDisplay) seedDisplay.textContent = String(score);
      if (livesDisplay) livesDisplay.textContent = "♥".repeat(Math.max(0, lives));
      if (distanceDisplay) distanceDisplay.textContent = `${Math.floor(distance)} m`;
    };

    const showOverlay = (title, description, buttonText) => {
      overlay.innerHTML = `
        <div class="game-result">
          <div class="game-result-icon">🌱</div>
          <h3>${title}</h3>
          <p>${description}</p>
          <p class="game-result-record">Eng yaxshi natija: ${best} ta urug‘</p>
          <button type="button" id="game-overlay-action">${buttonText}</button>
        </div>
      `;

      overlay.style.display = "grid";
      overlay.style.position = "absolute";
      overlay.style.inset = "0";
      overlay.style.zIndex = "5";
      overlay.style.background = "rgba(4, 16, 10, 0.88)";
      overlay.style.backdropFilter = "blur(8px)";
      overlay.style.textAlign = "center";

      const action = document.getElementById("game-overlay-action");

      if (action) {
        action.style.padding = "13px 26px";
        action.style.border = "0";
        action.style.borderRadius = "14px";
        action.style.background = "#b5b88a";
        action.style.color = "#10271b";
        action.style.fontWeight = "800";
        action.style.cursor = "pointer";
        action.addEventListener("click", startGame);
      }
    };

    const hideOverlay = () => {
      overlay.style.display = "none";
      overlay.innerHTML = "";
    };

    const resetGame = () => {
      score = 0;
      distance = 0;
      lives = 3;
      level = 1;
      speed = 270;
      spawnTimer = 1.1;
      seedTimer = 0.7;
      invulnerable = 0;
      animationTime = 0;
      particles = [];
      objects = [];

      player.x = Math.max(55, width * 0.14);
      player.y = groundY - player.height;
      player.velocityY = 0;
      player.onGround = true;
      player.walkTime = 0;

      input.left = false;
      input.right = false;
      input.jump = false;

      updateStats();
    };

    const startGame = () => {
      stopLoop();
      resize();
      resetGame();

      running = true;
      paused = false;
      gameOver = false;

      hideOverlay();

      startButton.textContent = "Qayta boshlash";
      lastTime = performance.now();

      raf = requestAnimationFrame(loop);
    };

    const stopLoop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      running = false;
    };

    const pauseGame = () => {
      if (!running || gameOver) return;

      paused = !paused;

      if (paused) {
        stopLoop();
        showOverlay("O‘yin pauzada", "Davom etishga tayyormisiz?", "Davom etish");
      } else {
        hideOverlay();
        running = true;
        lastTime = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    const finishGame = () => {
      if (gameOver) return;

      gameOver = true;
      stopLoop();

      if (score > best) {
        best = score;
        saveBest();
      }

      if (!xpAwarded) {
        try {
          if (localStorage.getItem(XP_KEY) !== "yes") {
            localStorage.setItem(XP_KEY, "yes");
            xpAwarded = true;

            if (window.EcoApp && typeof window.EcoApp.addXP === "function") {
              window.EcoApp.addXP(30);
            }
          }
        } catch {}
      }

      const message = score >= 20
        ? "Ajoyib natija! Siz ko‘plab urug‘larni saqlab qoldingiz."
        : score >= 8
          ? "Yaxshi urinish! Keyingi safar yanada ko‘proq urug‘ yig‘ing."
          : "Har bir urinish tajriba. Yana bir bor sinab ko‘ring.";

      showOverlay("O‘yin tugadi", `${message} Natija: ${score} ta urug‘.`, "Yana o‘ynash");
      updateStats();
    };

    const spawnSeed = () => {
      const floating = Math.random() > 0.55;

      objects.push({
        type: "seed",
        x: width + 30,
        y: floating ? groundY - random(90, 145) : groundY - 28,
        size: 17,
        rotation: random(-0.3, 0.3),
        collected: false
      });
    };

    const spawnObstacle = () => {
      const type = Math.random() > 0.5 ? "rock" : "branch";
      const obstacleWidth = type === "rock" ? random(28, 42) : random(38, 55);
      const obstacleHeight = type === "rock" ? random(25, 36) : random(20, 29);

      objects.push({
        type,
        x: width + 35,
        y: groundY - obstacleHeight,
        width: obstacleWidth,
        height: obstacleHeight,
        hit: false
      });
    };

    const addParticles = (x, y, amount, color) => {
      for (let i = 0; i < amount; i++) {
        particles.push({
          x,
          y,
          vx: random(-100, 100),
          vy: random(-150, -25),
          life: random(0.35, 0.75),
          maxLife: 0.75,
          size: random(2, 5),
          color
        });
      }
    };

    const intersects = (a, b) => {
      return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
      );
    };

    const collectSeed = (object) => {
      object.collected = true;
      score++;
      addParticles(object.x, object.y, 12, "#c8d98a");
      updateStats();
    };

    const hitObstacle = (object) => {
      if (invulnerable > 0 || object.hit) return;

      object.hit = true;
      lives--;
      invulnerable = 1.25;

      addParticles(player.x + player.width / 2, player.y + 20, 15, "#e5b56b");
      updateStats();

      if (lives <= 0) finishGame();
    };

    const update = (dt) => {
      animationTime += dt;
      distance += speed * dt / 10;

      level = Math.min(10, 1 + Math.floor(distance / 180));
      speed = Math.min(470, 270 + (level - 1) * 22);

      if (invulnerable > 0) invulnerable -= dt;

      if (input.left) player.x -= 250 * dt;
      if (input.right) player.x += 250 * dt;

      player.x = Math.max(12, Math.min(width - player.width - 12, player.x));

      if (input.jump && player.onGround) {
        player.velocityY = -player.jumpPower;
        player.onGround = false;
        input.jump = false;
        addParticles(player.x + player.width / 2, groundY - 4, 5, "#91a98a");
      }

      player.velocityY += 1650 * dt;
      player.y += player.velocityY * dt;

      if (player.y + player.height >= groundY) {
        player.y = groundY - player.height;
        player.velocityY = 0;
        player.onGround = true;
      }

      if (player.onGround && (input.left || input.right)) {
        player.walkTime += dt * 12;
      }

      spawnTimer -= dt;
      seedTimer -= dt;

      if (spawnTimer <= 0) {
        spawnObstacle();
        spawnTimer = random(1.35, 2.15) * Math.max(0.68, 1 - level * 0.025);
      }

      if (seedTimer <= 0) {
        spawnSeed();
        seedTimer = random(0.85, 1.4);
      }

      for (const object of objects) {
        object.x -= speed * dt;

        if (object.type === "seed" && !object.collected) {
          const playerBox = {
            x: player.x + 5,
            y: player.y + 5,
            width: player.width - 10,
            height: player.height - 10
          };

          const seedBox = {
            x: object.x - object.size / 2,
            y: object.y - object.size / 2,
            width: object.size,
            height: object.size
          };

          if (intersects(playerBox, seedBox)) collectSeed(object);
        }

        if ((object.type === "rock" || object.type === "branch") && !object.hit) {
          const playerBox = {
            x: player.x + 7,
            y: player.y + 7,
            width: player.width - 14,
            height: player.height - 10
          };

          const obstacleBox = {
            x: object.x + 3,
            y: object.y + 4,
            width: object.width - 6,
            height: object.height - 4
          };

          if (intersects(playerBox, obstacleBox)) hitObstacle(object);
        }
      }

      objects = objects.filter(object => object.x > -100 && !object.collected);

      for (const cloud of clouds) {
        cloud.x -= cloud.speed * dt;

        if (cloud.x < -cloud.size * 3) {
          cloud.x = width + cloud.size;
          cloud.y = random(35, height * 0.36);
        }
      }

      for (const tree of trees) {
        tree.x -= speed * dt * tree.layer * 0.25;

        if (tree.x < -100) {
          tree.x = width + random(20, 100);
          tree.size = random(35, 85);
        }
      }

      for (const particle of particles) {
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
        particle.vy += 260 * dt;
        particle.life -= dt;
      }

      particles = particles.filter(particle => particle.life > 0);

      updateStats();
    };

    const roundedRect = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
    };

    const drawBackground = () => {
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, "#102d23");
      sky.addColorStop(0.65, "#1c4430");
      sky.addColorStop(1, "#304b31");

      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      const glow = ctx.createRadialGradient(width * 0.78, height * 0.2, 5, width * 0.78, height * 0.2, height * 0.65);
      glow.addColorStop(0, "rgba(198, 190, 117, 0.2)");
      glow.addColorStop(1, "rgba(198, 190, 117, 0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      for (const cloud of clouds) {
        ctx.fillStyle = "rgba(220, 230, 196, 0.12)";
        ctx.beginPath();
        ctx.ellipse(cloud.x, cloud.y, cloud.size, cloud.size * 0.35, 0, 0, Math.PI * 2);
        ctx.ellipse(cloud.x + cloud.size * 0.55, cloud.y + 2, cloud.size * 0.7, cloud.size * 0.28, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#193a2a";
      ctx.beginPath();
      ctx.moveTo(0, groundY - 65);

      for (let x = 0; x <= width + 30; x += 30) {
        ctx.lineTo(x, groundY - 65 + Math.sin(x * 0.012 + animationTime * 0.25) * 13);
      }

      ctx.lineTo(width, groundY);
      ctx.lineTo(0, groundY);
      ctx.closePath();
      ctx.fill();

      for (const tree of trees) {
        const baseY = groundY - 48;
        const size = tree.size;

        ctx.fillStyle = "#10291e";
        ctx.fillRect(tree.x - 4, baseY - size * 0.35, 8, size * 0.65);

        ctx.fillStyle = "#28533a";
        ctx.beginPath();
        ctx.arc(tree.x, baseY - size * 0.55, size * 0.38, 0, Math.PI * 2);
        ctx.arc(tree.x - size * 0.2, baseY - size * 0.35, size * 0.27, 0, Math.PI * 2);
        ctx.arc(tree.x + size * 0.2, baseY - size * 0.35, size * 0.27, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#253d29";
      ctx.fillRect(0, groundY, width, height - groundY);

      ctx.fillStyle = "rgba(181, 184, 138, 0.25)";
      ctx.fillRect(0, groundY, width, 3);

      ctx.strokeStyle = "rgba(190, 200, 145, 0.12)";
      ctx.lineWidth = 2;

      for (let i = 0; i < width; i += 55) {
        const x = (i - (distance * 3) % 55);
        ctx.beginPath();
        ctx.moveTo(x, groundY + 20);
        ctx.lineTo(x - 12, groundY + 30);
        ctx.stroke();
      }
    };

    const drawPlayer = () => {
      if (invulnerable > 0 && Math.floor(animationTime * 12) % 2 === 0) return;

      const x = player.x;
      const y = player.y;
      const bob = player.onGround ? Math.sin(player.walkTime) * 2 : 0;

      ctx.save();
      ctx.translate(x + player.width / 2, y + bob);

      ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
      ctx.beginPath();
      ctx.ellipse(0, player.height + 5, 23, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#b5b88a";
      roundedRect(-14, 11, 28, 30, 9);
      ctx.fill();

      ctx.fillStyle = "#e6e7d5";
      ctx.beginPath();
      ctx.arc(0, 8, 13, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#1a3527";
      ctx.beginPath();
      ctx.arc(-4, 7, 1.7, 0, Math.PI * 2);
      ctx.arc(4, 7, 1.7, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#1a3527";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 11, 3, 0.15, Math.PI - 0.15);
      ctx.stroke();

      ctx.fillStyle = "#527b51";
      roundedRect(-12, 18, 24, 7, 3);
      ctx.fill();

      const legMove = player.onGround ? Math.sin(player.walkTime) * 5 : 0;

      ctx.strokeStyle = "#e1d7b5";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";

      ctx.beginPath();
      ctx.moveTo(-7, 39);
      ctx.lineTo(-8 + legMove, 47);
      ctx.moveTo(7, 39);
      ctx.lineTo(8 - legMove, 47);
      ctx.stroke();

      ctx.restore();
    };

    const drawSeed = object => {
      ctx.save();
      ctx.translate(object.x, object.y);
      ctx.rotate(Math.sin(animationTime * 3 + object.x) * 0.2);

      ctx.shadowColor = "#d5e99a";
      ctx.shadowBlur = 14;

      ctx.fillStyle = "#d4e79a";
      ctx.beginPath();
      ctx.ellipse(0, 0, 8, 12, -0.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#78965d";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-2, 8);
      ctx.lineTo(5, -8);
      ctx.stroke();

      ctx.restore();
    };

    const drawObstacle = object => {
      if (object.type === "rock") {
        ctx.fillStyle = "#8c927d";
        ctx.beginPath();
        ctx.moveTo(object.x, groundY);
        ctx.lineTo(object.x + 5, object.y + 9);
        ctx.lineTo(object.x + object.width * 0.45, object.y);
        ctx.lineTo(object.x + object.width - 3, object.y + 7);
        ctx.lineTo(object.x + object.width, groundY);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "rgba(255,255,255,0.17)";
        ctx.beginPath();
        ctx.ellipse(object.x + object.width * 0.4, object.y + 9, 6, 3, -0.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.save();
        ctx.translate(object.x, object.y);
        ctx.rotate(-0.12);

        ctx.strokeStyle = "#9a815c";
        ctx.lineWidth = 9;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(0, object.height * 0.7);
        ctx.lineTo(object.width, object.height * 0.3);
        ctx.stroke();

        ctx.strokeStyle = "#526c42";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(object.width * 0.55, object.height * 0.45);
        ctx.lineTo(object.width * 0.72, 0);
        ctx.stroke();

        ctx.restore();
      }
    };

    const drawParticles = () => {
      for (const particle of particles) {
        ctx.globalAlpha = Math.max(0, particle.life / particle.maxLife);
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    const drawLevel = () => {
      ctx.fillStyle = "rgba(5, 18, 12, 0.45)";
      roundedRect(16, 15, 115, 37, 12);
      ctx.fill();

      ctx.fillStyle = "#e8e8d8";
      ctx.font = "700 13px Arial";
      ctx.fillText(`BOSQICH ${level}`, 29, 38);

      ctx.fillStyle = "#b5b88a";
      ctx.font = "700 12px Arial";
      ctx.fillText(`${score} URUG‘`, width - 100, 38);
    };

    const draw = () => {
      if (!ctx) return;

      ctx.clearRect(0, 0, width, height);

      drawBackground();

      for (const object of objects) {
        if (object.type === "seed") drawSeed(object);
        else drawObstacle(object);
      }

      drawPlayer();
      drawParticles();
      drawLevel();
    };

    const loop = timestamp => {
      if (!running || paused || gameOver) return;

      const dt = Math.min((timestamp - lastTime) / 1000, 0.032);
      lastTime = timestamp;

      update(dt);
      draw();

      if (running && !gameOver && !paused) {
        raf = requestAnimationFrame(loop);
      }
    };

    const setInput = (key, value) => {
      input[key] = value;
    };

    const bindHoldButton = (button, key) => {
      if (!button) return;

      button.style.touchAction = "none";

      button.addEventListener("pointerdown", event => {
        event.preventDefault();
        setInput(key, true);

        if (button.setPointerCapture) {
          try {
            button.setPointerCapture(event.pointerId);
          } catch {}
        }
      });

      const release = event => {
        event.preventDefault();
        setInput(key, false);
      };

      button.addEventListener("pointerup", release);
      button.addEventListener("pointercancel", release);
      button.addEventListener("lostpointercapture", () => setInput(key, false));
      button.addEventListener("pointerleave", event => {
        if (event.buttons === 0) setInput(key, false);
      });
    };

    bindHoldButton(leftButton, "left");
    bindHoldButton(rightButton, "right");

    if (jumpButton) {
      jumpButton.style.touchAction = "none";

      jumpButton.addEventListener("pointerdown", event => {
        event.preventDefault();
        input.jump = true;
      });
    }

    window.addEventListener("keydown", event => {
      const key = event.key.toLowerCase();

      if (["arrowleft", "arrowright", "arrowup", " ", "a", "d", "w"].includes(key)) {
        event.preventDefault();
      }

      if (key === "arrowleft" || key === "a") input.left = true;
      if (key === "arrowright" || key === "d") input.right = true;
      if (key === " " || key === "arrowup" || key === "w") input.jump = true;

      if (key === "escape" && modal && modal.classList.contains("active")) {
        pauseGame();
      }
    });

    window.addEventListener("keyup", event => {
      const key = event.key.toLowerCase();

      if (key === "arrowleft" || key === "a") input.left = false;
      if (key === "arrowright" || key === "d") input.right = false;
      if (key === " " || key === "arrowup" || key === "w") input.jump = false;
    });

    window.addEventListener("blur", () => {
      input.left = false;
      input.right = false;
      input.jump = false;
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && running) pauseGame();
    });
const playButton = document.getElementById("play-storm");

if (playButton && modal) {
  playButton.addEventListener("click", () => {
    modal.classList.add("active");
    modal.style.display = "grid";
    modal.setAttribute("aria-hidden", "false");
  });
}
    startButton.addEventListener("click", startGame);

    if (modal) {
    modal.addEventListener("click", event => {
  const closeButton = event.target.closest("[data-close-modal], .modal-close");

  if (closeButton) {
    stopLoop();
    input.left = false;
    input.right = false;
    input.jump = false;
    modal.classList.remove("active");
    modal.style.display = "none";
    modal.setAttribute("aria-hidden", "true");
  }
});
    }

    if (window.ResizeObserver) {
      const observer = new ResizeObserver(() => {
        resize();
      });

      observer.observe(canvas);
    } else {
      window.addEventListener("resize", resize);
    }

    readBest();
    resize();
    updateStats();

    overlay.style.display = "grid";
    showOverlay(
      "ECO RESCUE",
      "Urug‘larni yig‘ing, to‘siqlardan sakrab o‘ting va tabiatni tiklashga yordam bering.",
      "O‘yinni boshlash"
    );

    startButton.textContent = "O‘yinni boshlash";
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
