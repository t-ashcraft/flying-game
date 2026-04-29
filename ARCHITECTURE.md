# Architecture (Simple, Flash-Style)

## Project Goals
Keep it lightweight and easy to run from a local file. Favor a small number of files, plain JavaScript, and simple object-style modules.

## Folder Structure
```
/
  index.html
  /css
    styles.css
  /js
    main.js
    game.js
    entities.js
    ui.js
    levels.js
    upgrades.js
    storage.js
    api.js
  /assets
    /sprites
    /sfx
```

## File Responsibilities
- index.html: Canvas + UI containers, load scripts.
- css/styles.css: Layout, HUD, menus, simple effects.
- js/main.js: Bootstraps, loads data, starts game loop.
- js/game.js: Core loop, state machine, timing.
- js/entities.js: Player, bullets, enemies, boss, hit logic.
- js/ui.js: Menus, level select, shop, HUD.
- js/levels.js: Level definitions, enemy patterns, difficulty.
- js/upgrades.js: Upgrade rules, costs, apply effects.
- js/storage.js: Local save for money, unlocked levels, upgrades.
- js/api.js: Unsplash fetch and background handling.

## Naming Conventions
- Files: lowercase, hyphen-free, short (e.g., levels.js).
- Variables and functions: camelCase (e.g., spawnWave()).
- Classes/constructors: PascalCase (e.g., Player, Enemy).
- Constants: UPPER_SNAKE_CASE (e.g., LEVEL_DURATION_MS).
- One global namespace object: Game (avoid leaking globals).

## Game Loop Style
- Fixed timestep update (e.g., 60 fps) with a simple delta guard.
- Clear, update, draw order per frame.
- Keep entities in arrays; remove by filtering each frame.

## Data Layout
- Levels are plain objects in js/levels.js.
- Upgrades are plain objects with cost, max, and effect.
- Enemy types defined in js/entities.js with stats and behavior.

## Local Save
- Use localStorage for:
  - Unlocked level index.
  - Money total.
  - Purchased upgrades.

## API Usage
- Unsplash request per level start using the theme keyword.
- Cache last background URL per theme in localStorage.

## Minimal Build Approach
- No bundler.
- Scripts loaded in order in index.html.
