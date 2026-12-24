# Techihub — A World Beyond the Screen

A fresh, playable browser-based 3D virtual city prototype built with Next.js, React Three Fiber and Three.js.

## Start on macOS (Apple Silicon supported)

Requires Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Click **Enter the City** and use WASD/arrow keys to walk, Shift to run. Use the moon/sun control for lighting. The **Districts** menu lists places to discover.

## What's implemented

- Procedural 3D urban environment with buildings, window lights, roads, sidewalks/ground, trees, streetlights, and a central plaza.
- Third-person controllable avatar with smooth camera following and basic directional animation.
- Six named destinations, nearby-place information, district guide, day/night control, responsive interface.
- Runs entirely locally; **no Supabase credentials or AWS deployment required**.

## Important prototype limitations

- This is an initial city prototype, not a production-ready multiplayer service.
- Buildings are currently simple procedural geometry, not photorealistic assets.
- No sign-in, database, persistent avatars, chat, networking, audio, or mobile joystick yet.
- Collision detection is limited to city boundaries and the central monument; buildings are not yet collision-aware.
- Day/night lighting is illustrative. The audio icon is a placeholder, not working audio.
- Test performance on real mobile devices before deployment.

## Roadmap

1. Improve city collision, movement and mobile controls.
2. Add enterable venues, animations, optimized 3D assets and performance profiling.
3. Add secure Supabase Auth, user profiles and persistent avatar settings.
4. Add authorized multiplayer presence and movement synchronization.
5. Add tests, CI, deployment and monitoring.

## GitHub

Create a new empty repository named `techihub` in GitHub, then run:

```bash
git init
git add .
git commit -m "Initial Techihub virtual city prototype"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/techihub.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub account name.
