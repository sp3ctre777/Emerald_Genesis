# 🌱 Emerald Genesis

A living world. An evolving civilization. An observer's experience.

**v0.4.1 — Fit-to-screen Observer Room** | In development

[Launch website](https://sp3ctre777.github.io/Emerald_Genesis/) · [Changelog](CHANGELOG.md) · [Roadmap](ROADMAP.md)

## Run

Open `index.html` in a recent browser. It is self-contained and does not need a build step, internet access, assets, or API keys. The world is saved locally in the browser; use Settings → Export world for a portable JSON backup. When hosting using GitHub Pages, put the generated `index.html` at the root of the selected publishing branch. The current version does not synchronize visitors or run while closed.

## Observe

- Left: archive (generated records, experiments, journal memories and constructions; ENN observer bulletin and historical cartridges access retained events).
- Center: live 256 × 128 tile region. Drag, scroll to zoom, or use arrow/WASD keys while focused on the map. Select a person or animal to examine it. Minimap is intentionally not in the viewport.
- Right: world observatory, navigation map, population history and species registry.
- Navigate using the room edge buttons, horizontal trackpad scrolling outside the simulation, swiping outside the canvas, or Alt+Left/Right.
- Simulation controls are expressed in simulated hours per real second. Pause and step are available.
- Settings provides save, export, import and reset. Refreshing loads the browser save. A reset is a new local timeline, not a resurrection inside an existing timeline.

## Source

- `engine.js`: deterministic state and hour-step simulation, seeded terrain, organisms, agents, resources, experiments and records.
- `app.js`: browser UI and procedural canvas sprites, navigation and serialization.
- `index.template.html`: layout and CSS.
- `build.cjs`: creates self-contained index.html.
- `test.cjs`: reference-timeline smoke tests.

The v0.2 through v0.4.1 interface patches currently live directly in `index.html`. Port them into the source template and app before rebuilding, otherwise the build may overwrite them. Browser and device testing remains pending.

## Implemented and limitations

The two founders start without structures or tools. They select among actions according to needs, curiosity, caution and companion trust. Their individual memories accumulate from experiences. Terrain and sprites are generated from code. Six fictional animal types have predator–prey interactions, resource-dependent survival and inherited variation in size, speed and limb count. Limb count has a simplified movement cost. Three material experiments have predefined outcomes and numerical success conditions; actual test attempts, failures and prototype records emerge from agent actions. This is not a general physics or invention engine. Weather, shelter, resource consumption and regrowth are simplified. Population is capped at 420 wildlife for performance. The engine does not yet implement human children, cell or organ-level development, actual AI consciousness/free will, autonomous government, original languages, dynamic news institutions, art creation, street exploration, or metaphysical mechanics.


## Development history

See [CHANGELOG.md](CHANGELOG.md) for releases and [ROADMAP.md](ROADMAP.md) for future plans.
