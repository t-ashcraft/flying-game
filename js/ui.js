(() => {
  const Game = window.Game;

  Game.ui = {
    init() {
      this.cache();
      this.bind();
      this.renderLevelList();
      this.renderShop();
      this.updateHud();
    },

    cache() {
      this.hudLevel = document.getElementById("hud-level");
      this.hudMoney = document.getElementById("hud-money");
      this.hudHealth = document.getElementById("hud-health");
      this.hudState = document.getElementById("hud-state");

      this.screens = {
        menu: document.getElementById("screen-menu"),
        select: document.getElementById("screen-select"),
        shop: document.getElementById("screen-shop"),
        gameover: document.getElementById("screen-gameover"),
        win: document.getElementById("screen-win")
      };

      this.levelList = document.getElementById("level-list");
      this.shopList = document.getElementById("shop-list");
      this.gameoverText = document.getElementById("gameover-reason");
    },

    bind() {
      document.getElementById("btn-start").addEventListener("click", () => {
        Game.setState("select");
      });

      document.getElementById("btn-select-back").addEventListener("click", () => {
        Game.setState("menu");
      });

      document.getElementById("btn-shop-back").addEventListener("click", () => {
        Game.setState("select");
      });

      document.getElementById("btn-shop-play").addEventListener("click", () => {
        Game.startLevel(Game.selectedLevelIndex);
      });

      document.getElementById("btn-retry").addEventListener("click", () => {
        Game.startLevel(Game.currentLevelIndex);
      });

      document.getElementById("btn-gameover-back").addEventListener("click", () => {
        Game.setState("select");
      });

      document.getElementById("btn-win-continue").addEventListener("click", () => {
        Game.setState("select");
      });

      document.getElementById("btn-win-restart").addEventListener("click", () => {
        Game.resetProgress();
        Game.setState("menu");
      });
    },

    updateState(state) {
      Object.keys(this.screens).forEach((key) => {
        this.screens[key].classList.toggle("is-visible", key === state);
      });
      this.hudState.textContent = state;
      if (state === "select") {
        this.renderLevelList();
      }
      if (state === "shop") {
        this.renderShop();
      }
    },

    updateHud() {
      const levelName = Game.currentLevel
        ? `Level ${Game.currentLevelIndex + 1}`
        : "Level 1";
      this.hudLevel.textContent = levelName;
      this.hudMoney.textContent = `$${Game.storage.data.money}`;
      this.hudHealth.textContent = `Health: ${Game.player ? Math.round(Game.player.health) : 100}`;
    },

    renderLevelList() {
      const unlocked = Game.storage.data.unlockedLevel;
      this.levelList.innerHTML = "";

      Game.levels.list.forEach((level, index) => {
        const item = document.createElement("div");
        item.className = "level-item";

        const label = document.createElement("span");
        label.textContent = `${index + 1}. ${level.name}`;

        const button = document.createElement("button");
        button.textContent = index <= unlocked ? "Select" : "Locked";
        button.disabled = index > unlocked;
        button.addEventListener("click", () => {
          Game.selectedLevelIndex = index;
          Game.setState("shop");
        });

        item.appendChild(label);
        item.appendChild(button);
        this.levelList.appendChild(item);
      });
    },

    renderShop() {
      this.shopList.innerHTML = "";
      Game.upgrades.forEach((upgrade) => {
        const item = document.createElement("div");
        item.className = "shop-item";

        const current = Game.storage.data.upgrades[upgrade.key];
        const isMaxed = current >= upgrade.max;
        const cost = Game.getUpgradeCost(upgrade, current);
        const costLabel = isMaxed ? "Maxed" : cost !== null ? `$${cost}` : "N/A";

        const label = document.createElement("span");
        label.textContent = `${upgrade.name} (${current}/${upgrade.max})`;

        const button = document.createElement("button");
        button.textContent = costLabel;
        button.disabled = isMaxed || cost === null || Game.storage.data.money < cost;
        button.addEventListener("click", () => {
          Game.purchaseUpgrade(upgrade.key);
          this.renderShop();
          this.updateHud();
        });

        item.appendChild(label);
        item.appendChild(button);
        this.shopList.appendChild(item);
      });
    },

    setGameOverText(text) {
      this.gameoverText.textContent = text;
    }
  };
})();
