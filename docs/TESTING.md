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
