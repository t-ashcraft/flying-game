(() => {
  window.Game = window.Game || {};
  const Game = window.Game;

  Game.config = {
    width: 960,
    height: 540,
    maxDelta: 0.1,
    step: 1 / 60
  };

  Game.input = {
    keys: {}
  };

  Game.boot = () => {
    Game.canvas = document.getElementById("gameCanvas");
    Game.ctx = Game.canvas.getContext("2d");

    Game.bindInput();
    Game.storage.load();
    Game.levels.init();
    Game.ui.init();

    Game.setState("menu");
    Game.startLoop();
  };

  Game.bindInput = () => {
    window.addEventListener("keydown", (event) => {
      Game.input.keys[event.code] = true;
      if (event.code === "Space") {
        event.preventDefault();
      }
    });

    window.addEventListener("keyup", (event) => {
      Game.input.keys[event.code] = false;
    });
  };

  document.addEventListener("DOMContentLoaded", Game.boot);
})();
