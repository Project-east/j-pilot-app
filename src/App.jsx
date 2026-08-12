import React, { useState } from "react";
import { Home } from "lucide-react";
import { T } from "./theme";
import { favKey } from "./data";

import { TopBar } from "./components/TopBar";
import { BottomNav } from "./components/BottomNav";

import { RegionScreen } from "./screens/RegionScreen";
import { PurposeScreen } from "./screens/PurposeScreen";
import { PlacesScreen } from "./screens/PlacesScreen";
import { RouteScreen } from "./screens/RouteScreen";
import { CultureScreen } from "./screens/CultureScreen";
import { SavedScreen } from "./screens/SavedScreen";

/* ---------------------------------------------------------
   App shell
--------------------------------------------------------- */
export default function App() {
  const [tab, setTab] = useState("explore");
  const [region, setRegion] = useState(null);
  const [purpose, setPurpose] = useState(null);
  const [place, setPlace] = useState(null);
  const [favorites, setFavorites] = useState(new Map()); // key -> { region, purpose, place }

  const explore = place ? "route" : purpose ? "places" : region ? "purposes" : "regions";

  function back() {
    if (place) return setPlace(null);
    if (purpose) return setPurpose(null);
    if (region) return setRegion(null);
  }

  function goHome() {
    setPlace(null);
    setPurpose(null);
    setRegion(null);
    setTab("explore");
  }

  function toggleFav(pl) {
    if (!region || !purpose) return;
    const key = favKey(region, purpose, pl);
    setFavorites((prev) => {
      const next = new Map(prev);
      if (next.has(key)) next.delete(key);
      else next.set(key, { region, purpose, place: pl });
      return next;
    });
  }

  function isFav(pl) {
    if (!region || !purpose) return false;
    return favorites.has(favKey(region, purpose, pl));
  }

  // For the map view, favorites lookup is by place name only (simplified within a region+purpose context)
  const favNamesInView = new Set(
    Array.from(favorites.values())
      .filter((f) => region && purpose && f.region.id === region.id && f.purpose.id === purpose.id)
      .map((f) => f.place.name)
  );

  function openFavorite(f) {
    setRegion(f.region);
    setPurpose(f.purpose);
    setPlace(f.place);
    setTab("explore");
  }

  let header = { title: "J-pilot", onBack: null };
  const homeButton = (
    <button onClick={goHome} className="p-1.5 rounded-full shrink-0" style={{ background: "rgba(246,241,230,0.12)" }} aria-label="Home">
      <Home size={17} color={T.washi} />
    </button>
  );
  if (tab === "explore") {
    if (explore === "purposes") header = { title: region.name, onBack: back, right: homeButton };
    if (explore === "places") header = {
      title: purpose.label, onBack: back, right: homeButton,
      crumbs: [
        { label: "Home", onClick: goHome },
        { label: region.name, onClick: () => setPurpose(null) },
        { label: purpose.label, onClick: null },
      ],
    };
    if (explore === "route") header = {
      title: "Route", onBack: back, right: homeButton,
      crumbs: [
        { label: "Home", onClick: goHome },
        { label: region.name, onClick: () => { setPurpose(null); setPlace(null); } },
        { label: purpose.label, onClick: () => setPlace(null) },
        { label: place.name, onClick: null },
      ],
    };
  } else if (tab === "saved") {
    header = { title: "Saved", onBack: null };
  } else {
    header = { title: "Manners & Culture", onBack: null };
  }

  return (
    <div className="w-full h-[100dvh] flex flex-col items-center justify-center" style={{ background: T.washi }}>
      <div
        className="relative overflow-hidden flex flex-col w-full h-full sm:max-w-[430px]"
        style={{ background: T.washi }}
      >
        <TopBar {...header} />
        <div className="flex-1 overflow-y-auto">
          {tab === "explore" && explore === "regions" && (
            <RegionScreen onPick={(r) => setRegion(r)} />
          )}
          {tab === "explore" && explore === "purposes" && (
            <PurposeScreen region={region} onPick={(p) => setPurpose(p)} />
          )}
          {tab === "explore" && explore === "places" && (
            <PlacesScreen
              region={region}
              purpose={purpose}
              favorites={favNamesInView}
              onToggleFav={toggleFav}
              onPick={(pl) => setPlace(pl)}
            />
          )}
          {tab === "explore" && explore === "route" && (
            <RouteScreen region={region} place={place} isFav={isFav(place)} onToggleFav={toggleFav} />
          )}
          {tab === "saved" && <SavedScreen favorites={favorites} onOpen={openFavorite} />}
          {tab === "culture" && <CultureScreen />}
        </div>
        <BottomNav tab={tab} setTab={setTab} savedCount={favorites.size} />
      </div>
    </div>
  );
}
