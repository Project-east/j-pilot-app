# J-pilot

## Setup

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Structure

- `src/theme.js` — colors, fonts
- `src/data.js` — regions, purposes, places, manners data
- `src/components/` — shared UI pieces (TopBar, BottomNav, PlaceCard, MapView, RouteDiagram, Tag, FavStar)
- `src/screens/` — each app screen (RegionScreen, PurposeScreen, PlacesScreen, RouteScreen, CultureScreen, SavedScreen)
- `src/App.jsx` — app shell / state / routing
