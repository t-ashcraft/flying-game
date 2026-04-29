(() => {
  const Game = window.Game;

  Game.levels = {
    list: [],
    init() {
      this.list = [
        { name: "Jungle Run", theme: "jungle", durationMs: 30000, difficulty: 1 },
        { name: "City Skies", theme: "city", durationMs: 30000, difficulty: 2 },
        { name: "Desert Dash", theme: "desert", durationMs: 30000, difficulty: 3 },
        { name: "Icy Drift", theme: "icy", durationMs: 30000, difficulty: 4 },
        { name: "Castle Siege", theme: "castle", durationMs: 30000, difficulty: 5 }
      ];
    }
  };
})();
