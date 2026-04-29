(() => {
  const Game = window.Game;

  Game.upgrades = [
    { key: "guns", name: "Extra Gun", max: 4, cost: 150 },
    { key: "rateOfFire", name: "Faster Fire", max: 8, cost: 120 },
    { key: "damage", name: "Damage Boost", max: 30, cost: 140 },
    { key: "maxHealth", name: "Hull Plates", max: 160, cost: 160 }
  ];
})();
