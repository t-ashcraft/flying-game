(() => {
  const Game = window.Game;

  Game.api = {
    warned: false,
    getAccessKey() {
      return window.UNSPLASH_ACCESS_KEY || localStorage.getItem("unsplashKey") || null;
    },

    async getBackgroundForTheme(theme) {
      const cacheKey = `bg-${theme}`;
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        return cached;
      }
      const accessKey = this.getAccessKey();
      if (!accessKey) {
        if (!this.warned) {
          console.warn("Unsplash key not set. Add window.UNSPLASH_ACCESS_KEY or localStorage 'unsplashKey'.");
          this.warned = true;
        }
        return null;
      }
      const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
        theme
      )}&orientation=landscape&per_page=1&content_filter=high`;
      const response = await fetch(url, {
        headers: {
          Authorization: `Client-ID ${accessKey}`
        }
      });
      if (!response.ok) {
        return null;
      }
      const data = await response.json();
      const photo = data.results && data.results[0];
      if (!photo || !photo.urls || !photo.urls.regular) {
        return null;
      }
      const imageUrl = photo.urls.regular;
      localStorage.setItem(cacheKey, imageUrl);
      return imageUrl;
    },

    async applyBackground(theme) {
      const target = document.getElementById("stage-bg");
      if (!target) {
        return;
      }
      const imageUrl = await this.getBackgroundForTheme(theme);
      if (imageUrl) {
        target.style.backgroundImage = `url('${imageUrl}')`;
      }
    }
  };
})();
