# TODO

## Core Setup
- Create index.html with canvas and UI containers
- Add base styles for layout, HUD, menus
- Wire up script loading order

## Game Loop
- Implement main loop (update/draw)
- Add game state machine (menu, level, shop, select, gameover)
- Add fixed timestep / frame timing guard

## Player and Combat
- Player movement and bounds
- Bullet spawning and firing rate
- Multi-gun support (2nd, 3rd, 4th gun)
- Damage and health system

## Enemies
- Define light/fast and slow/tanky types
- Movement patterns and spawn logic
- Enemy health bars (thin)
- Collision and damage rules

## Levels
- Level data with themes and difficulty scaling
- 5 levels with 30s timers
- Boss level logic and boss behavior
- Enemy spawn waves per level

## Economy and Upgrades
- Money earned from kills
- Upgrade shop UI
- Upgrade rules: rate of fire, damage, health, extra guns

## Menus and Flow
- Level select with locked/unlocked states
- Between-level flow (select -> shop -> level)
- Game over and retry options

## Unsplash Backgrounds
- Unsplash API fetch by theme
- Background image caching
- Apply background at level start

## Persistence
- Save money, unlocked levels, upgrades to localStorage
- Load and validate save data on boot

## Polish
- Basic hit effects and feedback
- Balance pass for enemy health and damage
- Verify difficulty curve across levels
