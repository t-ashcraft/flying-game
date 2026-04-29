(() => {
  const Game = window.Game;

  Game.api = {
    async getBackgroundForTheme(theme) {
      const cacheKey = `bg-${theme}`;
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        return cached;
      }
      return null;
    }
  };
})();
