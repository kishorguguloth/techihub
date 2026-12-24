# Techihub Hyderabad — first city milestone

This is a **stylized Hyderabad-inspired** 3D professional networking city, not a geographic replica or real-time map.

## Included
- HITEC City, Madhapur, and Gachibowli district identities and descriptions.
- Six named city destinations and storefront labels.
- Updated Hyderabad-themed landing copy and world status.
- "Find people" discovery panel with interest search UI, an honest empty state, and district descriptions.
- Existing third-person camera, avatar movement, collision, and day/night controls preserved.

## Not implemented yet
- Real professional accounts, published profiles, invite review, messaging, and multiplayer.
- Search is a UI preview only; it does not query a database or return fictional members.
- Real geospatial coordinates, traffic, building accuracy, or third-party assets.

## Test before merging
```bash
npm install
npm run lint
npm run build
npm run dev
```
1. Enter the city and verify the Hyderabad hero and district signage.
2. Open Find people, type a search term, and confirm the honest empty state.
3. Open Districts, verify all six locations and close the modal.
4. Rotate the camera by dragging, zoom with scroll, walk using WASD.
5. Test building collision and avatar movement on each road.
6. Test mobile-width layouts and both day/night modes.

The changes were committed through GitHub. No local build or browser verification has been performed by the connector.
