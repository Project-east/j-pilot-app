import {
  Footprints, UtensilsCrossed, Gift, Sparkles, Landmark,
  Train, Trash2, Camera, Users, Volume2, Wallet,
} from "lucide-react";
import { T } from "./theme";

/* ---------------------------------------------------------
   Mock data
--------------------------------------------------------- */
export const REGIONS = [
  { id: "narita-airport", name: "Narita Airport", kanji: "成田空港", city: "Chiba", tag: "Your gateway to Japan", lines: [T.ink, T.sand], comingSoon: false },
  { id: "narita", name: "Narita", kanji: "成田", city: "Chiba", tag: "Temple town by the airport", lines: [T.vermil, T.sand], comingSoon: false },
  { id: "asakusa", name: "Asakusa", kanji: "浅草", city: "Tokyo", tag: "Old Tokyo temple town", lines: [T.vermil, T.sand], comingSoon: true },
  { id: "shibuya", name: "Shibuya", kanji: "渋谷", city: "Tokyo", tag: "Neon crossings, youth culture", lines: [T.sage, T.sand], comingSoon: true },
  { id: "yokohama", name: "Yokohama", kanji: "横浜", city: "Kanagawa", tag: "Harbor city & Chinatown", lines: [T.ink, T.sand], comingSoon: true },
  { id: "kamakura", name: "Kamakura", kanji: "鎌倉", city: "Kanagawa", tag: "Seaside temples & the Great Buddha", lines: [T.sage, T.sand], comingSoon: true },
];
// Rollout order: Narita Airport + Narita city (pilot) → Kanto (Asakusa, Shibuya, Yokohama, Kamakura)

export const PURPOSES = [
  { id: "food", label: "Food", kanji: "食事", icon: UtensilsCrossed, blurb: "Meals, snacks & sweets" },
  { id: "souvenir", label: "Souvenirs", kanji: "お土産", icon: Gift, blurb: "Gifts to bring home" },
  { id: "leisure", label: "Leisure", kanji: "レジャー", icon: Sparkles, blurb: "Baths, arcades, relaxing" },
  { id: "sightseeing", label: "Sightseeing", kanji: "観光", icon: Landmark, blurb: "Shrines, views, history" },
  { id: "transport", label: "Transport", kanji: "都市間移動", icon: Train, blurb: "Move on to another city" },
];

export const STATION = {
  "narita-airport": "Narita Airport T2·T3 Sta.",
  narita: "Narita Sta.",
  asakusa: "Asakusa Sta.",
  shibuya: "Shibuya Sta.",
  yokohama: "Yokohama Sta.",
  kamakura: "Kamakura Sta.",
};

/* Tag styling — payment tags (sage) vs dietary tags (vermil) */
export const PAYMENT_WORDS = ["Cash", "Suica", "Credit", "Card", "IC Card"];
export function tagKind(label) {
  return PAYMENT_WORDS.some((w) => label.includes(w)) ? "payment" : "dietary";
}

export const PLACES = {
  "narita-airport": {
    food: [
      { name: "Narita Gourmet Court", tag: "Ramen & gyoza food court, T1", walk: "3 min", price: "¥¥", tags: ["Credit Card OK"], pos: { x: 45, y: 55 }, route: { line: "Terminal 1", color: T.ink, stops: ["Airport Sta.", "Terminal 1 4F"], time: "3 min walk", fare: "—" } },
      { name: "Sushi Kyubey Narita", tag: "Counter sushi before your flight", walk: "6 min", price: "¥¥¥", tags: ["Credit Card OK"], pos: { x: 65, y: 40 }, route: { line: "Terminal 2", color: T.ink, stops: ["Airport Sta.", "Terminal 2 3F"], time: "6 min walk", fare: "—" } },
    ],
    souvenir: [
      { name: "Narita Edo Market", tag: "Japan-themed gift arcade", walk: "4 min", price: "¥–¥¥¥", tags: ["Cash & Card"], pos: { x: 50, y: 70 }, route: { line: "Terminal 1", color: T.ink, stops: ["Airport Sta.", "Terminal 1 4F"], time: "4 min walk", fare: "—" } },
      { name: "Narita Duty Free", tag: "Tax-free shopping, departures", walk: "—", price: "¥¥–¥¥¥", tags: ["Credit Card OK"], pos: { x: 75, y: 60 }, route: { line: "Terminal 2", color: T.ink, stops: ["Airport Sta.", "Terminal 2 Departures"], time: "8 min walk", fare: "—" } },
    ],
    leisure: [
      { name: "9 Hours Nap Lounge", tag: "Pod naps & showers", walk: "5 min", price: "¥¥", tags: ["Credit Card OK"], pos: { x: 35, y: 35 }, route: { line: "Terminal 2", color: T.ink, stops: ["Airport Sta.", "Terminal 2 4F"], time: "5 min walk", fare: "—" } },
      { name: "Narita Airport Onsen", tag: "Day-use bath before your flight", walk: "10 min", price: "¥¥", tags: ["Credit Card OK"], pos: { x: 85, y: 20 }, route: { line: "Terminal 1", color: T.ink, stops: ["Airport Sta.", "Terminal 1 Annex"], time: "10 min walk", fare: "—" } },
    ],
    sightseeing: [
      { name: "Narita Airport Observation Deck", tag: "Runway-view deck, Sky Deck", walk: "7 min", price: "¥500", tags: [], pos: { x: 55, y: 15 }, route: { line: "Terminal 2", color: T.ink, stops: ["Airport Sta.", "Terminal 2 Sky Deck"], time: "7 min walk", fare: "—" } },
      { name: "Aviation Park", tag: "Free runway-side park", walk: "—", price: "Free", tags: [], pos: { x: 90, y: 85 }, route: { line: "Airport Limousine Bus", color: T.sage, stops: ["Airport Sta.", "Aviation Park"], time: "15 min", fare: "¥300" } },
    ],
    transport: [
      {
        name: "Narita (city)", tag: "Temple town, 1 stop away",
        routes: {
          fastest: { label: "Keisei / JR Local", color: T.vermil, stops: ["Airport Sta.", "Narita Sta."], time: "10 min", fare: "¥270" },
          cheapest: { label: "Keisei / JR Local", color: T.vermil, stops: ["Airport Sta.", "Narita Sta."], time: "10 min", fare: "¥270" },
        },
      },
      {
        name: "Tokyo Sta.", tag: "Central Tokyo",
        routes: {
          fastest: { label: "JR Narita Express", color: T.ink, stops: ["Airport Sta.", "Tokyo Sta."], time: "60 min", fare: "¥3250" },
          cheapest: { label: "JR Sobu Line Rapid", color: T.sage, stops: ["Airport Sta.", "Chiba Sta.", "Tokyo Sta."], time: "90 min", fare: "¥1520" },
        },
      },
      {
        name: "Ueno Sta.", tag: "Tokyo's north side",
        routes: {
          fastest: { label: "Keisei Skyliner", color: T.vermil, stops: ["Airport Sta.", "Nippori Sta.", "Ueno Sta."], time: "41 min", fare: "¥2570" },
          cheapest: { label: "Keisei Main Line Ltd. Exp.", color: T.sage, stops: ["Airport Sta.", "Keisei-Takasago Sta.", "Ueno Sta."], time: "80 min", fare: "¥1270" },
        },
      },
      {
        name: "Asakusa", tag: "Temple district",
        routes: {
          fastest: { label: "Keisei Main Line Ltd. Exp.", color: T.vermil, stops: ["Airport Sta.", "Keisei-Takasago Sta.", "Asakusa Sta."], time: "75 min", fare: "¥1310" },
          cheapest: { label: "Keisei Main Line (Local)", color: T.sage, stops: ["Airport Sta.", "Keisei-Takasago Sta.", "Asakusa Sta."], time: "100 min", fare: "¥1270" },
        },
      },
      {
        name: "Yokohama Sta.", tag: "Harbor city",
        routes: {
          fastest: { label: "JR Narita Express, direct", color: T.ink, stops: ["Airport Sta.", "Tokyo Sta.", "Yokohama Sta."], time: "95 min", fare: "¥4600" },
          cheapest: { label: "Keisei + Keikyu combo", color: T.sage, stops: ["Airport Sta.", "Aoto Sta.", "Yokohama Sta."], time: "115 min", fare: "¥2200" },
        },
      },
    ],
  },
  narita: {
    food: [
      { name: "Kawatoyo Honten", tag: "Charcoal-grilled unagi", walk: "5 min", price: "¥¥¥", tags: ["Cash Only"], pos: { x: 42, y: 62 }, route: { line: "Omotesando", color: T.vermil, stops: ["Narita Sta.", "Omotesando"], time: "5 min walk", fare: "—" } },
      { name: "Sakuranoya Sweets", tag: "Yomogi mochi & dango", walk: "6 min", price: "¥", tags: ["Suica OK"], pos: { x: 58, y: 55 }, route: { line: "Omotesando", color: T.vermil, stops: ["Narita Sta.", "Omotesando"], time: "6 min walk", fare: "—" } },
      { name: "Bodai Shojin Ryori", tag: "Buddhist vegetarian temple cuisine", walk: "9 min", price: "¥¥", tags: ["Vegetarian", "Halal Friendly", "Credit Card OK"], pos: { x: 62, y: 30 }, route: { line: "Omotesando", color: T.vermil, stops: ["Narita Sta.", "Shinshoji Approach"], time: "9 min walk", fare: "—" } },
    ],
    souvenir: [
      { name: "Naritasan Omotesando", tag: "Old post-town shopping street", walk: "3 min", price: "¥–¥¥", tags: ["Cash & Card"], pos: { x: 50, y: 75 }, route: { line: "Omotesando", color: T.vermil, stops: ["Narita Sta.", "Omotesando"], time: "3 min walk", fare: "—" } },
      { name: "Suzuki Yokan-ten", tag: "Chestnut yokan sweets", walk: "7 min", price: "¥¥", tags: ["Cash Only"], pos: { x: 44, y: 48 }, route: { line: "Omotesando", color: T.vermil, stops: ["Narita Sta.", "Omotesando"], time: "7 min walk", fare: "—" } },
    ],
    leisure: [
      { name: "Naritasan Park", tag: "Ponds & seasonal gardens", walk: "10 min", price: "Free", tags: [], pos: { x: 60, y: 18 }, route: { line: "Omotesando", color: T.vermil, stops: ["Narita Sta.", "Naritasan Park"], time: "10 min walk", fare: "—" } },
      { name: "Narita Yumeh Onsen", tag: "Airport-area day spa", walk: "—", price: "¥¥", tags: ["Credit Card OK"], pos: { x: 82, y: 85 }, route: { line: "Keisei Main", color: T.sage, stops: ["Narita Sta.", "Higashi-Narita Sta."], time: "9 min", fare: "¥260" } },
    ],
    sightseeing: [
      { name: "Naritasan Shinshoji", tag: "Major Shingon Buddhist temple", walk: "8 min", price: "Free", tags: [], pos: { x: 56, y: 14 }, route: { line: "Omotesando", color: T.vermil, stops: ["Narita Sta.", "Shinshoji Temple"], time: "8 min walk", fare: "—" } },
      { name: "Museum of Aeronautical Sciences", tag: "Aviation history museum", walk: "—", price: "¥500", tags: ["Suica OK", "Credit Card OK"], pos: { x: 88, y: 90 }, route: { line: "Shibayama Rwy.", color: T.sage, stops: ["Narita Sta.", "Shibayama-Chiyoda Sta."], time: "20 min", fare: "¥520" } },
    ],
    transport: [
      {
        name: "Tokyo Sta.", tag: "Central Tokyo",
        routes: {
          fastest: { label: "JR Narita Express", color: T.ink, stops: ["Narita Sta.", "Tokyo Sta."], time: "55 min", fare: "¥3070" },
          cheapest: { label: "JR Sobu Line Rapid", color: T.sage, stops: ["Narita Sta.", "Chiba Sta.", "Tokyo Sta."], time: "85 min", fare: "¥1340" },
        },
      },
      {
        name: "Ueno Sta.", tag: "Tokyo's north side",
        routes: {
          fastest: { label: "Keisei Skyliner", color: T.vermil, stops: ["Narita Sta.", "Nippori Sta.", "Ueno Sta."], time: "44 min", fare: "¥2570" },
          cheapest: { label: "Keisei Main Line Ltd. Exp.", color: T.sage, stops: ["Narita Sta.", "Keisei-Takasago Sta.", "Ueno Sta."], time: "75 min", fare: "¥1050" },
        },
      },
      {
        name: "Asakusa", tag: "Temple district",
        routes: {
          fastest: { label: "Keisei Main Line Ltd. Exp.", color: T.vermil, stops: ["Narita Sta.", "Keisei-Takasago Sta.", "Asakusa Sta."], time: "70 min", fare: "¥1290" },
          cheapest: { label: "Keisei Main Line (Local)", color: T.sage, stops: ["Narita Sta.", "Keisei-Takasago Sta.", "Asakusa Sta."], time: "95 min", fare: "¥1050" },
        },
      },
      {
        name: "Yokohama Sta.", tag: "Harbor city",
        routes: {
          fastest: { label: "JR Narita Express, direct", color: T.ink, stops: ["Narita Sta.", "Tokyo Sta.", "Yokohama Sta."], time: "90 min", fare: "¥4370" },
          cheapest: { label: "Keisei + Keikyu combo", color: T.sage, stops: ["Narita Sta.", "Aoto Sta.", "Yokohama Sta."], time: "110 min", fare: "¥1980" },
        },
      },
      { name: "Narita Airport T2·T3", tag: "Free shuttle bus", price: "Free", route: { line: "Airport Shuttle", color: T.sand, stops: ["Narita Sta.", "Terminal 2 · 3"], time: "12 min", fare: "Free" } },
    ],
  },
  asakusa: {
    food: [
      { name: "Asakusa Menchi", tag: "Fried croquette stand", walk: "3 min", price: "¥", tags: ["Cash Only"], route: { line: "Ginza Line", color: T.vermil, stops: ["Asakusa Sta.", "Kaminarimon St."], time: "3 min walk", fare: "—" } },
      { name: "Imahan Sukiyaki", tag: "Sukiyaki since 1895", walk: "8 min", price: "¥¥¥", tags: ["Credit Card OK"], route: { line: "Ginza Line", color: T.vermil, stops: ["Asakusa Sta.", "Denboin-dori"], time: "8 min walk", fare: "—" } },
    ],
    souvenir: [
      { name: "Nakamise-dori", tag: "Traditional shopping street", walk: "1 min", price: "¥–¥¥", tags: ["Cash & Card"], route: { line: "Ginza Line", color: T.vermil, stops: ["Asakusa Sta.", "Nakamise-dori"], time: "1 min walk", fare: "—" } },
      { name: "Fujiya Tenugui", tag: "Hand-dyed cotton cloths", walk: "6 min", price: "¥¥", tags: ["Cash Only"], route: { line: "Ginza Line", color: T.vermil, stops: ["Asakusa Sta.", "Denboin-dori"], time: "6 min walk", fare: "—" } },
    ],
    leisure: [
      { name: "Rox Star Bowling", tag: "Bowling & arcade", walk: "10 min", price: "¥¥", tags: ["Credit Card OK"], route: { line: "Tsukuba Exp.", color: T.sage, stops: ["Asakusa Sta.", "Rox Bldg."], time: "10 min walk", fare: "—" } },
      { name: "Jakotsuyu Sento", tag: "Local public bathhouse", walk: "12 min", price: "¥", tags: ["Cash Only"], route: { line: "Ginza Line", color: T.vermil, stops: ["Asakusa Sta.", "Rokku Broadway"], time: "12 min walk", fare: "—" } },
    ],
    sightseeing: [
      { name: "Senso-ji Temple", tag: "Tokyo's oldest temple", walk: "5 min", price: "Free", tags: [], route: { line: "Ginza Line", color: T.vermil, stops: ["Asakusa Sta.", "Senso-ji"], time: "5 min walk", fare: "—" } },
      { name: "Sumida River Walk", tag: "River-side promenade", walk: "7 min", price: "Free", tags: [], route: { line: "Ginza Line", color: T.vermil, stops: ["Asakusa Sta.", "Azuma Bridge"], time: "7 min walk", fare: "—" } },
    ],
  },
  shibuya: {
    food: [
      { name: "Nonbei Yokocho", tag: "Tiny izakaya alley", walk: "4 min", price: "¥¥", tags: ["Cash Only"], route: { line: "Ginza Line", color: T.sage, stops: ["Shibuya Sta.", "Nonbei Yokocho"], time: "4 min walk", fare: "—" } },
      { name: "Ichiran Shibuya", tag: "Solo-booth ramen", walk: "3 min", price: "¥¥", tags: ["Vegetarian", "Credit Card OK"], route: { line: "JR Yamanote", color: T.ink, stops: ["Shibuya Sta.", "Center-gai"], time: "3 min walk", fare: "—" } },
    ],
    souvenir: [
      { name: "Shibuya Loft", tag: "Design goods & stationery", walk: "6 min", price: "¥¥", tags: ["Cash & Card"], route: { line: "JR Yamanote", color: T.ink, stops: ["Shibuya Sta.", "Koen-dori"], time: "6 min walk", fare: "—" } },
      { name: "Tokyu Hands", tag: "Everything-store gifts", walk: "9 min", price: "¥¥", tags: ["Cash & Card"], route: { line: "JR Yamanote", color: T.ink, stops: ["Shibuya Sta.", "Koen-dori"], time: "9 min walk", fare: "—" } },
    ],
    leisure: [
      { name: "Round1 Stadium", tag: "Karaoke, bowling, arcade", walk: "5 min", price: "¥¥", tags: ["Credit Card OK"], route: { line: "Ginza Line", color: T.sage, stops: ["Shibuya Sta.", "Bunkamura-dori"], time: "5 min walk", fare: "—" } },
      { name: "SHIBUYA SKY", tag: "Rooftop observation deck", walk: "2 min", price: "¥¥¥", tags: ["Credit Card OK"], route: { line: "JR Yamanote", color: T.ink, stops: ["Shibuya Sta.", "Shibuya Scramble Sq."], time: "2 min walk", fare: "—" } },
    ],
    sightseeing: [
      { name: "Shibuya Crossing", tag: "World's busiest crossing", walk: "1 min", price: "Free", tags: [], route: { line: "JR Yamanote", color: T.ink, stops: ["Shibuya Sta.", "Hachiko Exit"], time: "1 min walk", fare: "—" } },
      { name: "Meiji Jingu Shrine", tag: "Forested Shinto shrine", walk: "—", price: "Free", tags: [], route: { line: "JR Yamanote", color: T.ink, stops: ["Shibuya Sta.", "Harajuku Sta.", "Meiji Jingu"], time: "12 min", fare: "¥150" } },
    ],
  },
};

export const MANNERS = [
  { title: "Shoes indoors", kanji: "土足厳禁", icon: Footprints, body: "Remove shoes at temples, ryokan, and homes with a raised genkan entryway. Slippers are usually provided; switch to bare feet or socks on tatami." },
  { title: "Trash & recycling", kanji: "ゴミ", icon: Trash2, body: "Public bins are rare. Carry a small bag for your own trash and sort it (burnable / PET bottles / cans) at your hotel or a convenience store." },
  { title: "Onsen & sento", kanji: "入浴マナー", icon: Sparkles, body: "Wash and rinse fully at the shower stations before entering the bath. Swimsuits are not worn. Visible tattoos may require a cover sticker or a private bath — ask staff." },
  { title: "Train etiquette", kanji: "車内マナー", icon: Train, body: "Keep phone calls off, set your phone to silent mode, and let passengers exit before boarding. Priority seating is reserved for those who need it." },
  { title: "Tipping", kanji: "チップ", icon: Wallet, body: "Tipping isn't practiced and can cause confusion. Good service is the standard, not an extra to reward — a bow or a verbal thanks is enough." },
  { title: "Shrines & photos", kanji: "参拝と撮影", icon: Camera, body: "Bow once before passing through a torii gate, and keep to the side of the path — the center is for the resident deity. Ask before photographing geiko/maiko or private ceremonies." },
  { title: "Queueing", kanji: "行列", icon: Users, body: "Lines form naturally for trains, elevators, and popular shops — stand to one side and wait your turn rather than clustering at the door." },
  { title: "Speaking volume", kanji: "会話の声量", icon: Volume2, body: "Public spaces, especially trains, are kept quiet. Save louder conversations for izakaya and outdoor areas." },
];

/* Unique key for a favorited place */
export function favKey(region, purpose, place) {
  return `${region.id}::${purpose.id}::${place.name}`;
}
