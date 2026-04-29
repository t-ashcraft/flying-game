(() => {
  const Game = window.Game;

  Game.storage = {
    key: "rocket-run-save",
    data: {
      money: 0,
      unlockedLevel: 0,
      upgrades: {
        guns: 1,
        rateOfFire: 4,
        damage: 10,
        maxHealth: 100,
        speed: 320
      }
    },
    defaults: {
      money: 0,
      unlockedLevel: 0,
      upgrades: {
        guns: 1,
        rateOfFire: 4,
        damage: 10,
        maxHealth: 100,
        speed: 320
      }
    },

    load() {
      const raw = localStorage.getItem(this.key);
      if (!raw) {
        return;
      }
      try {
        const parsed = JSON.parse(raw);
        this.data.money = parsed.money ?? this.data.money;
        this.data.unlockedLevel = parsed.unlockedLevel ?? this.data.unlockedLevel;
        this.data.upgrades = { ...this.data.upgrades, ...(parsed.upgrades || {}) };
      } catch (error) {
        console.warn("Save data invalid, using defaults.");
      }
    },

    save() {
      localStorage.setItem(this.key, JSON.stringify(this.data));
    },

    reset() {
      this.data = JSON.parse(JSON.stringify(this.defaults));
      this.save();
    }
  };
})();
