# Techihub manual verification

Run on macOS from the project root:

```bash
npm install
npm run lint
npm run build
npm run dev
```

Open http://localhost:3000 and select **Enter the City**.

1. WASD and arrow keys move the avatar; Shift increases speed.
2. Walk toward the nearest building: the avatar must stop at the facade rather than passing through it.
3. Walk diagonally into a building corner: movement should slide along the unblocked axis.
4. Approach the central monument: the avatar cannot pass through the monument.
5. Move along a street: movement must remain responsive.
6. Open Districts and How to Play; both overlays close correctly.
7. Toggle day/night and confirm the scene changes.
8. Resize the browser and check for broken layouts.
9. Run `npm audit` to inspect dependency warnings; do not blindly run `npm audit fix --force`.

**Status:** These are required checks, not claims of successful testing. This change has not been executed in a local browser by the GitHub connector.

**Known issues:** The city is still procedural, mobile touch movement is not implemented, audio is a placeholder, and authentication and multiplayer are future milestones.

## Avatar and city visual upgrade

1. Check that the avatar has a square head, eyes, hair, a jacket, articulated arms and legs, and shoes.
2. Walk in all directions and confirm the limbs swing during movement and settle when stationary.
3. Confirm the face points in the direction of travel (not backward).
4. Walk into each side of a building, including at diagonal angles; you must not pass through the walls.
5. Sprint into a building corner and verify that the avatar does not tunnel through the collision.
6. Confirm storefront signs, glass doors, window frames, floor trims, and roof details are visible.
7. Test both day and night scenes, and check performance on the MacBook Air M2.

The source has been committed, but a build and browser playtest are still required before merging.

## Reference-inspired third-person city

- Run `npm run lint` and `npm run build` before merging.
- Hold left mouse button on the 3D scene and drag: camera orbits around the avatar.
- Scroll over the 3D scene: camera zooms in and out within limits.
- WASD moves relative to the current camera direction; Shift runs.
- Check that pressing keyboard arrows does not scroll the page.
- Walk and sprint into building walls, corners and the central monument; no clipping should occur.
- Inspect the avatar's square head, face, hair, articulated arms/legs and shoes.
- Inspect storefront entrances, roof cornices, windows and building details.
- Test dragging, clicking navigation controls, zooming and both day/night modes.
- Test on a real Mac browser and check console errors and frame rate.

This is an original Techihub implementation influenced by the genre of interactive city worlds, not a reproduction of third-party models, textures, or code.
