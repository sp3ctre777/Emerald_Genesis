# Living world — prototype 0.1

This is an **unnamed experimental artificial-life website**. “Living world” is a descriptive interface label, not project branding.

## Run

Open `index.html` in a recent browser. It is self-contained and does not need a build step, internet access, assets, or API keys. The world is saved locally in the browser; use Settings → Export world for a portable JSON backup. When hosting using GitHub Pages, put the generated `index.html` at the root of the selected publishing branch. The current version does not synchronize visitors or run while closed.

## Observe

- Left: archive (generated records, experiments, journal memories and constructions; news remains empty until a news system exists).
- Center: live 256 × 128 tile region. Drag, scroll to zoom, or use arrow/WASD keys while focused on the map. Select a person or animal to examine it. Minimap is intentionally not in the viewport.
- Right: world observatory, navigation map, population history and species registry.
- Navigate using the page buttons, horizontal trackpad scrolling outside the simulation, swiping outside the canvas, or Alt+Left/Right.
- Simulation controls are expressed in simulated hours per real second. Pause and step are available.
- Settings provides save, export, import and reset. Refreshing loads the browser save. A reset is a new local timeline, not a resurrection inside an existing timeline.

## Source

- `engine.js`: deterministic state and hour-step simulation, seeded terrain, organisms, agents, resources, experiments and records.
- `app.js`: browser UI and procedural canvas sprites, navigation and serialization.
- `index.template.html`: layout and CSS.
- `build.cjs`: creates self-contained index.html.
- `test.cjs`: reference-timeline smoke tests.

After changing the source, run `node build.cjs` and `node test.cjs`.

## Implemented and limitations

The two founders start without structures or tools. They select among actions according to needs, curiosity, caution and companion trust. Their individual memories accumulate from experiences. Terrain and sprites are generated from code. Six fictional animal types have predator–prey interactions, resource-dependent survival and inherited variation in size, speed and limb count. Limb count has a simplified movement cost. Three material experiments have predefined outcomes and numerical success conditions; actual test attempts, failures and prototype records emerge from agent actions. This is not a general physics or invention engine. Weather, shelter, resource consumption and regrowth are simplified. Population is capped at 420 wildlife for performance. The engine does not yet implement human children, cell or organ-level development, actual AI consciousness/free will, autonomous government, original languages, dynamic news institutions, art creation, street exploration, or metaphysical mechanics.

## Roadmap and non-negotiable design commitments

- One authoritative continuously evolving universe (public read-only observers; optional accounts; restricted physical participation). The current prototype runs locally; next infrastructure milestone is a central server and durable state/history, with browsers as read-only observers. Global time control must be protected. No public deployment or expenditures without approval.
- Two founding humans, exceptionally intelligent with advanced scientific knowledge and familiar but autonomously developing relationship. Long early lifespans decline through environmental and genetic changes, with expanded founder genetic diversity. Intelligence and culture develop organically. No guaranteed survival or automatic resurrection. Natural dangers and independently arising conflict, not scripted enemies.
- Wild procedurally generated ecosystems; genetics, functional anatomy, cellular and organ-level development, behavior, predation, biodiversity and biological evolution. Possible independent advanced intelligence is not guaranteed.
- Expanded internally consistent physics and chemistry, emergent materials and experimental science/engineering. Objective world state must remain separate from agent beliefs, hypotheses and perceived knowledge.
- Hybrid cognitive architecture: persistent memories, needs, personality and individual reasoning; optional bounded language-model reasoning for complex tasks. No claim of actual consciousness. Autonomous relationships and goals; children learn and develop.
- Emergent society, institutions, language and art; procedural sprites, recorded works and historical archives. Read-only historical replay and independent experimental branches should preserve the canonical timeline.
- Multiple perspectives: world, regional/city and eventual street-level exploration. Keep the central viewport uncluttered; left archive grows when inhabitants produce records, right observatory contains navigation and research.
- Observer and ordinary physical visitor modes. Biological death permanent, metaphysical continuation hidden from normal observation; ultimate mysteries remain unresolved. These philosophical choices are future simulated mechanics, not established facts.
- Start small and extend chunk-wise only after the core simulation is stable. No project name chosen yet.

Proposed decisions are subject to user review. Build depth before population scale.
