# Deepcore

Deepcore is a self-contained browser game about descending into Vhera Deep, hauling ore, upgrading a prospector, recovering the exotic rocket materials, and escaping on a five-part rocket.

## Run

```sh
npm ci
npm run build
npx serve dist
```

The build is static and uses only page-relative URLs. Generated art, animation frames, particle systems, and WAV/MIDI audio are committed under `assets/`; the build step only copies those files.

Controls: WASD / arrows move and drill, Space thrusts, I opens the satchel, E opens the launch pad, M mutes, and ` toggles the debug overlay.

The deterministic automation surface is available at `window.__deepcore` with `reset`, `startExpedition`, `step`, `snapshot`, tile reads, world setup helpers, economy operations, rocket fabrication, and input injection.
