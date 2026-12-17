import { GAME_SETTINGS, GAME_STATES } from './settings';
import { applyFlap, createBird, stepBirdPhysics } from './physics';
import { checkCollisions } from './collision';
import { getDifficultyForScore, updateObstacles } from './obstacles';
import { DEFAULT_BIRD_ID } from './birds/birdData';
import { advanceBirdAnimation } from './birds/birdAnimation';
import { getBirdParticleColors, renderBirdSpecies } from './birds/birdRenderer';
import { playBirdFlightCall, stopAllBirdAudio } from './birds/birdAudio';

/**
 * Self-contained HTML5 Canvas engine for "Bird Flight Challenge".
 * Renders any of the 8 real bird species using species-authentic visuals & animations
 * while preserving 100% identical physics and collision hitboxes for fair gameplay.
 */
export class BirdFlightEngine {
  constructor(canvas, callbacks = {}, initialBirdId = DEFAULT_BIRD_ID) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.callbacks = callbacks;

    this.selectedBirdId = initialBirdId || DEFAULT_BIRD_ID;
    this.state = GAME_STATES.READY;
    this.paused = false;
    this.score = 0;
    this.bestScore = this.loadBestScore();
    this.bird = createBird();
    this.birdAnim = { wingAngle: 0, wingLift: 0, tailWave: 0, isHummingbird: false };
    this.obstacles = [];
    this.particles = [];
    this.clouds = [
      { x: 60, y: 84, scale: 0.9, speed: 14 },
      { x: 245, y: 128, scale: 1.15, speed: 10 },
      { x: 405, y: 70, scale: 0.75, speed: 18 },
    ];
    this.groundOffset = 0;
    this.hillOffset = 0;
    this.elapsedTime = 0;
    this.lastFrameTime = 0;
    this.rafId = null;
  }

  setSelectedBird(birdId) {
    this.selectedBirdId = birdId || DEFAULT_BIRD_ID;
    this.particles = [];
  }

  loadBestScore() {
    if (typeof window === 'undefined') return 0;
    try {
      const raw = window.localStorage.getItem(GAME_SETTINGS.storageKey);
      const parsed = parseInt(raw || '0', 10);
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    } catch {
      return 0;
    }
  }

  saveBestScore(val) {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(GAME_SETTINGS.storageKey, String(val));
    } catch {
      // Ignore private browsing storage restrictions
    }
  }

  startLoop() {
    if (this.rafId) return;
    this.lastFrameTime = performance.now();
    const loop = (now) => {
      const rawDt = (now - this.lastFrameTime) / 1000;
      this.lastFrameTime = now;
      const dt = Math.min(rawDt, 0.045);

      if (!this.paused) {
        this.update(dt);
      }
      this.render();
      this.rafId = window.requestAnimationFrame(loop);
    };
    this.rafId = window.requestAnimationFrame(loop);
  }

  stopLoop() {
    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  pause() {
    if (this.state === GAME_STATES.PLAYING && !this.paused) {
      this.paused = true;
      stopAllBirdAudio();
      this.callbacks.onPauseChange?.(true);
    }
  }

  resume() {
    if (this.paused) {
      this.paused = false;
      this.lastFrameTime = performance.now();
      this.callbacks.onPauseChange?.(false);
    }
  }

  startGame() {
    this.bird = createBird();
    this.obstacles = [];
    this.particles = [];
    this.score = 0;
    this.paused = false;
    this.state = GAME_STATES.PLAYING;
    applyFlap(this.bird);
    this.spawnFlapFeathers();
    // Play a short authentic takeoff call for the chosen bird species
    playBirdFlightCall(this.selectedBirdId, { minIntervalMs: 800, snippetMs: 1400 });
    this.callbacks.onStateChange?.(this.state);
    this.callbacks.onScoreChange?.(this.score, this.bestScore);
    this.callbacks.onPauseChange?.(false);
  }

  resetToReady() {
    this.bird = createBird();
    this.obstacles = [];
    this.particles = [];
    this.score = 0;
    this.paused = false;
    this.state = GAME_STATES.READY;
    this.callbacks.onStateChange?.(this.state);
    this.callbacks.onScoreChange?.(0, this.bestScore);
    this.callbacks.onPauseChange?.(false);
  }

  flap() {
    if (this.paused) {
      this.resume();
    }
    if (this.state === GAME_STATES.READY) {
      this.startGame();
      return;
    }
    if (this.state === GAME_STATES.PLAYING) {
      applyFlap(this.bird);
      this.spawnFlapFeathers();
    }
  }

  spawnFlapFeathers() {
    const palette = getBirdParticleColors(this.selectedBirdId);
    for (let i = 0; i < 4; i++) {
      this.particles.push({
        x: this.bird.x - 10,
        y: this.bird.y + (Math.random() - 0.5) * 10,
        vx: -50 - Math.random() * 55,
        vy: 15 + (Math.random() - 0.5) * 45,
        life: 0.45 + Math.random() * 0.25,
        maxLife: 0.7,
        size: 2.8 + Math.random() * 2.4,
        color: palette[i % palette.length],
      });
    }
  }

  update(dt) {
    this.elapsedTime += dt;

    for (const cloud of this.clouds) {
      cloud.x -= cloud.speed * dt;
      if (cloud.x < -100) {
        cloud.x = GAME_SETTINGS.width + 80;
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }

    if (this.state === GAME_STATES.GAME_OVER) {
      return;
    }

    const { speed } = getDifficultyForScore(this.score);
    const scrollSpeed = this.state === GAME_STATES.PLAYING ? speed : 65;
    this.groundOffset = (this.groundOffset + scrollSpeed * dt) % 48;
    this.hillOffset = (this.hillOffset + scrollSpeed * 0.24 * dt) % GAME_SETTINGS.width;

    // Identical physics across all bird characters for fair gameplay
    stepBirdPhysics(
      this.bird,
      dt,
      this.state === GAME_STATES.PLAYING,
      this.elapsedTime
    );

    // Species-authentic wingbeat & tail animation
    this.birdAnim = advanceBirdAnimation(
      this.bird,
      dt,
      this.state === GAME_STATES.PLAYING,
      this.selectedBirdId
    );

    if (this.state === GAME_STATES.PLAYING) {
      const gained = updateObstacles(this.obstacles, this.bird.x, dt, this.score);
      if (gained > 0) {
        this.score += gained;
        let isNewBest = false;
        if (this.score > this.bestScore) {
          this.bestScore = this.score;
          this.saveBestScore(this.bestScore);
          isNewBest = true;
        }
        // Play a brief authentic call on milestones (every 3 points, non-overlapping)
        if (this.score % 3 === 0 || isNewBest) {
          playBirdFlightCall(this.selectedBirdId, {
            minIntervalMs: 3200,
            snippetMs: 1300,
          });
        }
        this.callbacks.onScoreChange?.(this.score, this.bestScore, isNewBest);
      }

      if (checkCollisions(this.bird, this.obstacles)) {
        this.state = GAME_STATES.GAME_OVER;
        stopAllBirdAudio();
        this.callbacks.onStateChange?.(this.state);
        this.callbacks.onGameOver?.(this.score, this.bestScore);
      }
    }
  }

  render() {
    const ctx = this.ctx;
    const { width, height, groundHeight } = GAME_SETTINGS;
    const floorY = height - groundHeight;

    // 1. Morning Meadow Sky Gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, floorY);
    skyGrad.addColorStop(0, '#72B8C8');
    skyGrad.addColorStop(0.58, '#C9E6D8');
    skyGrad.addColorStop(1, '#F6EED8');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Warm Tropical Sun
    ctx.save();
    const sunGrad = ctx.createRadialGradient(392, 92, 10, 392, 92, 74);
    sunGrad.addColorStop(0, 'rgba(255, 245, 204, 0.95)');
    sunGrad.addColorStop(0.45, 'rgba(255, 232, 165, 0.35)');
    sunGrad.addColorStop(1, 'rgba(255, 232, 165, 0)');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(392, 92, 74, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. Drifting Clouds
    for (const c of this.clouds) {
      this.drawCloud(ctx, c.x, c.y, c.scale);
    }

    // 4. Parallax Misty Highlands & Rainforest Silhouette
    this.drawHills(ctx, floorY);

    // 5. Bamboo & Mossy Woodland Branch Obstacles
    for (const obs of this.obstacles) {
      this.drawBambooObstacle(ctx, obs, floorY);
    }

    // 6. Wing Feather Particles (tinted to species plumage)
    for (const p of this.particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 7. Scrolling Forest Floor Meadow
    this.drawGround(ctx, width, floorY, groundHeight);

    // 8. Selected Real Bird Species Character
    renderBirdSpecies(ctx, this.bird, this.selectedBirdId, this.birdAnim, 1);
  }

  drawCloud(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = 'rgba(255, 255, 252, 0.86)';
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.arc(22, -6, 25, 0, Math.PI * 2);
    ctx.arc(46, 0, 18, 0, Math.PI * 2);
    ctx.arc(22, 8, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawHills(ctx, floorY) {
    const w = GAME_SETTINGS.width;

    ctx.fillStyle = '#8FB9A4';
    ctx.beginPath();
    ctx.moveTo(0, floorY);
    for (let x = 0; x <= w; x += 24) {
      const y = floorY - 78 - Math.sin((x + this.hillOffset * 0.5) * 0.014) * 26;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, floorY);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#4B8267';
    ctx.beginPath();
    ctx.moveTo(0, floorY);
    for (let x = 0; x <= w; x += 18) {
      const wave =
        Math.sin((x + this.hillOffset) * 0.032) * 14 +
        Math.cos((x + this.hillOffset) * 0.075) * 7;
      ctx.lineTo(x, floorY - 40 - wave);
    }
    ctx.lineTo(w, floorY);
    ctx.closePath();
    ctx.fill();
  }

  drawBambooObstacle(ctx, obs, floorY) {
    const { x, width, gapY, gapHeight } = obs;
    const capHeight = 20;
    const capOverhang = 5;

    const drawStalk = (rx, ry, rw, rh, isTop) => {
      if (rh <= 0) return;

      const grad = ctx.createLinearGradient(rx, 0, rx + rw, 0);
      grad.addColorStop(0, '#1B4B36');
      grad.addColorStop(0.28, '#3B8A63');
      grad.addColorStop(0.62, '#2B6E4E');
      grad.addColorStop(1, '#143828');

      ctx.fillStyle = grad;
      ctx.fillRect(rx, ry, rw, rh);

      ctx.strokeStyle = 'rgba(220, 244, 228, 0.28)';
      ctx.lineWidth = 2;
      for (let ny = ry + 42; ny < ry + rh - 24; ny += 54) {
        ctx.beginPath();
        ctx.moveTo(rx + 2, ny);
        ctx.lineTo(rx + rw - 2, ny);
        ctx.stroke();
      }

      const capY = isTop ? ry + rh - capHeight : ry;
      const capGrad = ctx.createLinearGradient(
        rx - capOverhang,
        0,
        rx + rw + capOverhang,
        0
      );
      capGrad.addColorStop(0, '#163D2B');
      capGrad.addColorStop(0.32, '#4C9F73');
      capGrad.addColorStop(1, '#123123');

      ctx.fillStyle = capGrad;
      ctx.beginPath();
      ctx.roundRect(
        rx - capOverhang,
        capY,
        rw + capOverhang * 2,
        capHeight,
        7
      );
      ctx.fill();

      ctx.save();
      ctx.fillStyle = '#6BCB8B';
      const leafX = rx + rw + capOverhang - 2;
      const leafY = isTop ? capY + 6 : capY + 12;
      ctx.translate(leafX, leafY);
      ctx.rotate(isTop ? -0.45 : 0.45);
      ctx.beginPath();
      ctx.ellipse(6, 0, 8, 3.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    drawStalk(x, 0, width, gapY, true);
    const bottomY = gapY + gapHeight;
    drawStalk(x, bottomY, width, floorY - bottomY, false);
  }

  drawGround(ctx, width, floorY, groundHeight) {
    ctx.fillStyle = '#3B2F23';
    ctx.fillRect(0, floorY + 16, width, groundHeight - 16);

    ctx.fillStyle = '#2E6F4E';
    ctx.fillRect(0, floorY, width, 18);

    ctx.fillStyle = '#4AA372';
    for (let gx = -this.groundOffset; gx < width + 48; gx += 24) {
      ctx.beginPath();
      ctx.moveTo(gx, floorY + 14);
      ctx.lineTo(gx + 8, floorY + 2);
      ctx.lineTo(gx + 16, floorY + 14);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.fillRect(0, floorY + 18, width, 4);
  }
}
