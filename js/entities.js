(() => {
  const Game = window.Game;

  class Player {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.width = 28;
      this.height = 36;
      this.speed = 320;
      this.maxHealth = 100;
      this.health = this.maxHealth;
      this.guns = 1;
      this.rateOfFire = 4;
      this.damage = 10;
      this.lastShot = 0;
    }

    update(dt) {
      const input = Game.input.keys;
      let dx = 0;
      let dy = 0;

      if (input.ArrowLeft || input.KeyA) {
        dx -= 1;
      }
      if (input.ArrowRight || input.KeyD) {
        dx += 1;
      }
      if (input.ArrowUp || input.KeyW) {
        dy -= 1;
      }
      if (input.ArrowDown || input.KeyS) {
        dy += 1;
      }

      if (dx !== 0 || dy !== 0) {
        const length = Math.hypot(dx, dy) || 1;
        this.x += (dx / length) * this.speed * dt;
        this.y += (dy / length) * this.speed * dt;
      }

      this.x = Math.max(this.width / 2, Math.min(Game.config.width - this.width / 2, this.x));
      this.y = Math.max(this.height / 2, Math.min(Game.config.height - this.height / 2, this.y));

      if (input.Space) {
        this.tryShoot();
      }
    }

    tryShoot() {
      const now = performance.now() / 1000;
      if (now - this.lastShot < 1 / this.rateOfFire) {
        return;
      }
      this.lastShot = now;
      Game.spawnBullets(this);
    }

    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);

      ctx.fillStyle = "#c9e7ff";
      ctx.beginPath();
      ctx.moveTo(0, -this.height / 2);
      ctx.lineTo(this.width / 2, this.height / 2);
      ctx.lineTo(0, this.height / 4);
      ctx.lineTo(-this.width / 2, this.height / 2);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#ffb454";
      ctx.fillRect(-4, this.height / 4, 8, 10);
      ctx.restore();
    }
  }

  class Bullet {
    constructor(x, y, damage, angleDeg) {
      this.x = x;
      this.y = y;
      this.radius = 3;
      this.speed = 520;
      this.damage = damage;
      const radians = (angleDeg * Math.PI) / 180;
      this.vx = Math.sin(radians) * this.speed;
      this.vy = -Math.cos(radians) * this.speed;
      this.isDead = false;
    }

    update(dt) {
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      if (
        this.y < -10 ||
        this.y > Game.config.height + 10 ||
        this.x < -10 ||
        this.x > Game.config.width + 10
      ) {
        this.isDead = true;
      }
    }

    draw(ctx) {
      ctx.fillStyle = "#ffb454";
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  class Enemy {
    constructor(config) {
      this.type = config.type;
      this.x = config.x;
      this.y = config.y;
      this.width = config.width;
      this.height = config.height;
      this.speed = config.speed;
      this.maxHealth = config.maxHealth;
      this.health = this.maxHealth;
      this.contactDamage = config.contactDamage;
      this.reward = config.reward;
      this.drift = config.drift;
      this.frequency = config.frequency;
      this.phase = Math.random() * Math.PI * 2;
      this.time = 0;
      this.color = config.color;
      this.isDead = false;
    }

    update(dt) {
      this.time += dt;
      this.y += this.speed * dt;
      if (this.drift > 0) {
        this.x += Math.sin(this.time * this.frequency + this.phase) * this.drift * dt;
        this.x = Math.max(this.width / 2, Math.min(Game.config.width - this.width / 2, this.x));
      }
    }

    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.fillStyle = this.color;
      ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);

      const barWidth = this.width;
      const barHeight = 3;
      const healthRatio = Math.max(0, this.health / this.maxHealth);
      ctx.fillStyle = "#0b1220";
      ctx.fillRect(-barWidth / 2, -this.height / 2 - 6, barWidth, barHeight);
      ctx.fillStyle = "#ff6f61";
      ctx.fillRect(-barWidth / 2, -this.height / 2 - 6, barWidth * healthRatio, barHeight);

      ctx.restore();
    }

    getRect() {
      return {
        x: this.x - this.width / 2,
        y: this.y - this.height / 2,
        width: this.width,
        height: this.height
      };
    }
  }

  class Boss {
    constructor(config) {
      this.x = config.x;
      this.y = config.y;
      this.width = config.width;
      this.height = config.height;
      this.speed = config.speed;
      this.maxHealth = config.maxHealth;
      this.health = this.maxHealth;
      this.lungeSpeed = config.lungeSpeed;
      this.state = "patrol";
      this.stateTimer = 0;
      this.direction = 1;
      this.nextHorde = this.randomRange(2.5, 4.5);
      this.nextLunge = this.randomRange(3.5, 6.5);
      this.isDead = false;
      this.lungeActive = false;
    }

    randomRange(min, max) {
      return min + Math.random() * (max - min);
    }

    update(dt) {
      if (this.isDead) {
        return;
      }
      this.stateTimer += dt;
      this.nextHorde -= dt;
      this.nextLunge -= dt;

      if (this.state === "patrol") {
        this.x += this.direction * this.speed * dt;
        const leftBound = this.width / 2 + 20;
        const rightBound = Game.config.width - this.width / 2 - 20;
        if (this.x <= leftBound || this.x >= rightBound) {
          this.direction *= -1;
        }

        if (this.nextLunge <= 0) {
          this.state = "windup";
          this.stateTimer = 0;
          this.lungeActive = false;
          this.nextLunge = this.randomRange(4, 6.5);
        }
      }

      if (this.state === "windup") {
        if (this.stateTimer >= 0.8) {
          this.state = "lunge";
          this.stateTimer = 0;
          this.lungeActive = true;
        }
      }

      if (this.state === "lunge") {
        this.y += this.lungeSpeed * dt;
        if (this.y >= Game.config.height - 0) {
          this.state = "recover";
          this.stateTimer = 0;
        }
      }

      if (this.state === "recover") {
        this.y -= this.lungeSpeed * dt;
        if (this.y <= 90) {
          this.y = 90;
          this.state = "patrol";
          this.stateTimer = 0;
          this.lungeActive = false;
        }
      }
    }

    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);

      if (this.state === "windup") {
        ctx.strokeStyle = "rgba(255, 94, 94, 0.7)";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, this.height / 2);
        ctx.lineTo(0, Game.config.height - this.y);
        ctx.stroke();
      }

      ctx.fillStyle = "#ff8a65";
      ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);

      const barWidth = this.width;
      const barHeight = 6;
      const healthRatio = Math.max(0, this.health / this.maxHealth);
      ctx.fillStyle = "#0b1220";
      ctx.fillRect(-barWidth / 2, -this.height / 2 - 12, barWidth, barHeight);
      ctx.fillStyle = "#ff5252";
      ctx.fillRect(-barWidth / 2, -this.height / 2 - 12, barWidth * healthRatio, barHeight);

      ctx.restore();
    }

    getRect() {
      return {
        x: this.x - this.width / 2,
        y: this.y - this.height / 2,
        width: this.width,
        height: this.height
      };
    }
  }

  Game.resetPlayer = () => {
    const startX = Game.config.width / 2;
    const startY = Game.config.height - 80;
    Game.player = new Player(startX, startY);
    Game.applyUpgrades(Game.player);
  };

  Game.updatePlayer = (dt) => {
    if (Game.player) {
      Game.player.update(dt);
    }
  };

  Game.drawPlayer = (ctx) => {
    if (Game.player) {
      Game.player.draw(ctx);
    }
  };

  Game.spawnBullets = (player) => {
    const slots = Game.getGunSlots(player.guns);
    slots.forEach((slot) => {
      Game.bullets.push(
        new Bullet(
          player.x + slot.offset,
          player.y - player.height / 2,
          player.damage,
          slot.angle
        )
      );
    });
  };

  Game.getGunSlots = (guns) => {
    if (guns === 2) {
      return [
        { offset: -8, angle: 0 },
        { offset: 8, angle: 0 }
      ];
    }
    if (guns === 3) {
      return [
        { offset: -8, angle: 0 },
        { offset: 8, angle: 0 },
        { offset: 0, angle: -30 }
      ];
    }
    if (guns >= 4) {
      return [
        { offset: -10, angle: 0 },
        { offset: 10, angle: 0 },
        { offset: -18, angle: -30 },
        { offset: 18, angle: 30 }
      ];
    }
    return [{ offset: 0, angle: 0 }];
  };

  Game.updateBullets = (dt) => {
    Game.bullets.forEach((bullet) => bullet.update(dt));
    Game.bullets = Game.bullets.filter((bullet) => !bullet.isDead);
  };

  Game.drawBullets = (ctx) => {
    Game.bullets.forEach((bullet) => bullet.draw(ctx));
  };

  Game.applyUpgrades = (player) => {
    const upgrades = Game.storage.data.upgrades;
    player.guns = upgrades.guns;
    player.rateOfFire = upgrades.rateOfFire;
    player.damage = upgrades.damage;
    player.maxHealth = upgrades.maxHealth;
    player.speed = upgrades.speed;
    player.health = player.maxHealth;
  };

  Game.createEnemy = (type, x, y, difficulty) => {
    const scale = 1 + (difficulty - 1) * 0.18;
    if (type === "bruiser") {
      return new Enemy({
        type,
        x,
        y,
        width: 42,
        height: 34,
        speed: 90 * scale,
        maxHealth: 60 * scale,
        contactDamage: 18 + difficulty * 3,
        reward: Math.round(12 * scale),
        drift: 16,
        frequency: 1.2,
        color: "#6fd0ff"
      });
    }
    return new Enemy({
      type: "scout",
      x,
      y,
      width: 26,
      height: 24,
      speed: 160 * scale,
      maxHealth: 26 * scale,
      contactDamage: 10 + difficulty * 2,
      reward: Math.round(5 * scale),
      drift: 42,
      frequency: 2.4,
      color: "#ffd166"
    });
  };

  Game.createBoss = (difficulty) => {
    const tankyBase = 60 * (1 + (difficulty - 1) * 0.18);
    const maxHealth = Math.round(tankyBase * 100);
    return new Boss({
      x: Game.config.width / 2,
      y: 90,
      width: Math.round(Game.config.width * 0.33),
      height: 80,
      speed: 110,
      maxHealth,
      lungeSpeed: 620
    });
  };
})();
