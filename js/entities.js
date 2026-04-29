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
    constructor(x, y, damage) {
      this.x = x;
      this.y = y;
      this.radius = 3;
      this.speed = 520;
      this.damage = damage;
      this.isDead = false;
    }

    update(dt) {
      this.y -= this.speed * dt;
      if (this.y < -10) {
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

  Game.resetPlayer = () => {
    const startX = Game.config.width / 2;
    const startY = Game.config.height - 80;
    Game.player = new Player(startX, startY);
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
    const offsets = Game.getGunOffsets(player.guns);
    offsets.forEach((offset) => {
      Game.bullets.push(new Bullet(player.x + offset, player.y - player.height / 2, player.damage));
    });
  };

  Game.getGunOffsets = (guns) => {
    if (guns === 2) {
      return [-8, 8];
    }
    if (guns === 3) {
      return [-12, 0, 12];
    }
    if (guns >= 4) {
      return [-18, -6, 6, 18];
    }
    return [0];
  };

  Game.updateBullets = (dt) => {
    Game.bullets.forEach((bullet) => bullet.update(dt));
    Game.bullets = Game.bullets.filter((bullet) => !bullet.isDead);
  };

  Game.drawBullets = (ctx) => {
    Game.bullets.forEach((bullet) => bullet.draw(ctx));
  };
})();
