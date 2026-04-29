(() => {
  const Game = window.Game;

  Game.upgrades = [
    { key: "guns", name: "Extra Gun", max: 4, step: 1, costs: { 2: 50, 3: 100, 4: 150 } },
    { key: "rateOfFire", name: "Faster Fire", max: 8, step: 1, cost: 100 },
    { key: "damage", name: "Damage Boost", max: 30, step: 2, cost: 50 },
    { key: "maxHealth", name: "Hull Plates", max: 160, step: 10, cost: 40 },
    { key: "speed", name: "Thruster Boost", max: 520, step: 20, cost: 50 }
  ];
})();
