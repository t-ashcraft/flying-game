(() => {
  const Game = window.Game;

  Game.state = "menu";
  Game.currentLevelIndex = 0;
  Game.selectedLevelIndex = 0;
  Game.stats = { kills: 0 };
  Game.bullets = [];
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
      Game.drawPlayer(Game.ctx);
      Game.drawBullets(Game.ctx);
    }
  };

  Game.startLevel = (levelIndex) => {
    Game.currentLevelIndex = levelIndex;
    Game.currentLevel = Game.levels.list[levelIndex];
    Game.levelTimer = 0;
    Game.stats.kills = 0;
    Game.bullets = [];
    Game.resetPlayer();
    Game.setState("playing");
  };

  Game.completeLevel = () => {
    Game.storage.data.unlockedLevel = Math.max(
      Game.storage.data.unlockedLevel,
      Game.currentLevelIndex + 1
    );
    Game.storage.save();
    Game.setState("shop");
  };

  Game.gameOver = (reason) => {
    Game.ui.setGameOverText(reason);
    Game.setState("gameover");
  };
})();
