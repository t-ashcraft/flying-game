(() => {
  const Game = window.Game;

  Game.state = "menu";
  Game.currentLevelIndex = 0;
  Game.selectedLevelIndex = 0;
  Game.stats = { kills: 0 };
  Game.bullets = [];
  Game.enemies = [];
  Game.levelEarnings = 0;
  Game.floatingTexts = [];
  Game.lastTime = 0;
  Game.accumulator = 0;

  Game.setState = (nextState) => {
    Game.state = nextState;
    Game.ui.updateState(nextState);
  };

  Game.startLoop = () => {
    Game.lastTime = performance.now();
    requestAnimationFrame(Game.loop);
  };

  Game.loop = (time) => {
    const delta = Math.min((time - Game.lastTime) / 1000, Game.config.maxDelta);
    Game.lastTime = time;
    Game.accumulator += delta;

    while (Game.accumulator >= Game.config.step) {
      Game.update(Game.config.step);
      Game.accumulator -= Game.config.step;
    }

    Game.draw();
    requestAnimationFrame(Game.loop);
  };

  Game.update = (dt) => {
    if (Game.state === "playing") {
      Game.levelTimer += dt;
      Game.updatePlayer(dt);
      Game.updateBullets(dt);
      Game.updateEnemies(dt);
      Game.handleCollisions();
      Game.updateFloatingTexts(dt);

      if (Game.levelTimer >= Game.currentLevel.durationMs / 1000) {
        Game.completeLevel();
      }

      if (Game.player.health <= 0) {
        Game.gameOver("Your ship was destroyed.");
      }
    }

    Game.ui.updateHud();
  };

  Game.draw = () => {
    Game.ctx.clearRect(0, 0, Game.config.width, Game.config.height);

    Game.ctx.fillStyle = "#080c16";
    Game.ctx.fillRect(0, 0, Game.config.width, Game.config.height);

    if (Game.state === "playing") {
      Game.drawEnemies(Game.ctx);
      Game.drawPlayer(Game.ctx);
      Game.drawBullets(Game.ctx);
      Game.drawFloatingTexts(Game.ctx);
    }
  };

  Game.startLevel = (levelIndex) => {
    Game.currentLevelIndex = levelIndex;
    Game.currentLevel = Game.levels.list[levelIndex];
    Game.levelTimer = 0;
    Game.stats.kills = 0;
    Game.levelEarnings = 0;
    Game.bullets = [];
    Game.enemies = [];
    Game.spawnTimer = 0;
    Game.floatingTexts = [];
    Game.resetPlayer();
    Game.setState("playing");
  };

  Game.completeLevel = () => {
    Game.storage.data.money += Game.levelEarnings;
    Game.storage.save();
    Game.levelEarnings = 0;
    Game.storage.data.unlockedLevel = Math.max(
      Game.storage.data.unlockedLevel,
      Game.currentLevelIndex + 1
    );
    Game.storage.save();
    Game.setState("shop");
  };

  Game.gameOver = (reason) => {
    const payout = Math.floor(Game.levelEarnings * 0.5);
    if (payout > 0) {
      Game.storage.data.money += payout;
      Game.storage.save();
    }
    Game.levelEarnings = 0;
    Game.ui.setGameOverText(reason);
    Game.setState("gameover");
  };

  Game.updateEnemies = (dt) => {
    Game.spawnTimer += dt;
    const interval = Game.currentLevel.spawnIntervalMs / 1000;

    while (Game.spawnTimer >= interval) {
      Game.spawnTimer -= interval;
      Game.spawnEnemy();
    }

    Game.enemies.forEach((enemy) => enemy.update(dt));
    Game.enemies = Game.enemies.filter((enemy) => !enemy.isDead);
  };

  Game.drawEnemies = (ctx) => {
    Game.enemies.forEach((enemy) => enemy.draw(ctx));
  };

  Game.spawnEnemy = () => {
    const level = Game.currentLevel;
    const isTank = Math.random() < level.tankyChance;
    const type = isTank ? "bruiser" : "scout";
    const x = 40 + Math.random() * (Game.config.width - 80);
    Game.enemies.push(Game.createEnemy(type, x, -30, level.difficulty));
  };

  Game.handleCollisions = () => {
    Game.enemies.forEach((enemy) => {
      if (enemy.isDead) {
        return;
      }

      Game.bullets.forEach((bullet) => {
        if (bullet.isDead || enemy.isDead) {
          return;
        }
        if (Game.isBulletHitEnemy(bullet, enemy)) {
          bullet.isDead = true;
          enemy.health -= bullet.damage;
          if (enemy.health <= 0) {
            enemy.isDead = true;
            Game.stats.kills += 1;
            const reward = enemy.reward || 0;
            Game.levelEarnings += reward;
            if (reward > 0) {
              Game.addFloatingText(`+$${reward}`, enemy.x, enemy.y);
            }
          }
        }
      });

      if (enemy.isDead) {
        return;
      }

      if (Game.rectsOverlap(Game.getPlayerRect(), enemy.getRect())) {
        Game.player.health -= enemy.contactDamage;
        enemy.isDead = true;
      }

      if (enemy.y - enemy.height / 2 > Game.config.height) {
        Game.player.health -= enemy.contactDamage;
        enemy.isDead = true;
      }
    });

    Game.player.health = Math.max(0, Game.player.health);
  };

  Game.getPlayerRect = () => ({
    x: Game.player.x - Game.player.width / 2,
    y: Game.player.y - Game.player.height / 2,
    width: Game.player.width,
    height: Game.player.height
  });

  Game.rectsOverlap = (a, b) => {
    return (
      a.x < b.x + b.width &&
      a.x + a.width > b.x &&
      a.y < b.y + b.height &&
      a.y + a.height > b.y
    );
  };

  Game.isBulletHitEnemy = (bullet, enemy) => {
    const rect = enemy.getRect();
    const closestX = Math.max(rect.x, Math.min(bullet.x, rect.x + rect.width));
    const closestY = Math.max(rect.y, Math.min(bullet.y, rect.y + rect.height));
    const dx = bullet.x - closestX;
    const dy = bullet.y - closestY;
    return dx * dx + dy * dy <= bullet.radius * bullet.radius;
  };

  Game.addFloatingText = (text, x, y) => {
    Game.floatingTexts.push({ text, x, y, life: 0.8 });
  };

  Game.updateFloatingTexts = (dt) => {
    Game.floatingTexts.forEach((item) => {
      item.life -= dt;
      item.y -= 18 * dt;
    });
    Game.floatingTexts = Game.floatingTexts.filter((item) => item.life > 0);
  };

  Game.drawFloatingTexts = (ctx) => {
    ctx.save();
    ctx.font = "bold 14px Trebuchet MS";
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffd166";
    Game.floatingTexts.forEach((item) => {
      ctx.globalAlpha = Math.max(0, item.life / 0.8);
      ctx.fillText(item.text, item.x, item.y);
    });
    ctx.restore();
  };

  Game.purchaseUpgrade = (key) => {
    const upgrade = Game.upgrades.find((item) => item.key === key);
    if (!upgrade) {
      return;
    }
    const current = Game.storage.data.upgrades[key];
    if (current >= upgrade.max || Game.storage.data.money < upgrade.cost) {
      return;
    }
    Game.storage.data.money -= upgrade.cost;
    Game.storage.data.upgrades[key] = Math.min(current + upgrade.step, upgrade.max);
    Game.storage.save();
  };
})();
