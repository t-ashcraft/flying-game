(() => {
  const Game = window.Game;

  Game.levels = {
    list: [],
    init() {
      this.list = [
        {
          name: "Jungle Run",
          theme: "jungle",
          durationMs: 30000,
          difficulty: 1,
          spawnIntervalMs: 1400,
          tankyChance: 0.15
        },
        {
          name: "City Skies",
          theme: "city",
          durationMs: 30000,
          difficulty: 2,
          spawnIntervalMs: 1200,
          tankyChance: 0.22
        },
        {
          name: "Desert Dash",
          theme: "desert",
          durationMs: 30000,
          difficulty: 3,
          spawnIntervalMs: 1000,
          tankyChance: 0.3
        },
        {
          name: "Icy Drift",
          theme: "icy",
          durationMs: 30000,
          difficulty: 4,
          spawnIntervalMs: 850,
          tankyChance: 0.38
        },
        {
          name: "Castle Siege",
          theme: "castle",
          durationMs: 30000,
          difficulty: 5,
          spawnIntervalMs: 700,
          tankyChance: 0.46,
          isBoss: true
        }
      ];
    }
  };
})();
