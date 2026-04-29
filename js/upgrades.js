(() => {
  const Game = window.Game;

  Game.upgrades = [
    { key: "guns", name: "Extra Gun", max: 4, step: 1, cost: 150 },
    { key: "rateOfFire", name: "Faster Fire", max: 8, step: 1, cost: 120 },
    { key: "damage", name: "Damage Boost", max: 30, step: 2, cost: 140 },
    { key: "maxHealth", name: "Hull Plates", max: 160, step: 10, cost: 160 },
    { key: "speed", name: "Thruster Boost", max: 420, step: 20, cost: 130 }
  ];
})();
