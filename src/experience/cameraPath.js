// Single source of truth for the continuous 8-scene 3D camera journey.
// Coordinate system: +Y up, 1 unit = 1 meter, South = +Z (arrival), North = -Z (pool & mountains).

export const SCENES = [
  {
    id: 'aerial',
    index: '01',
    label: 'Jungle Aerial Intro',
    eyebrow: '01 / Arrival',
    title: 'Above The Emerald Canopy',
    description:
      'A private architectural sanctuary nestled in the heart of an untouched tropical valley.',
    range: [0.0, 0.13],
    jumpProgress: 0.0,
  },
  {
    id: 'entrance',
    index: '02',
    label: 'Grand Entrance',
    eyebrow: '02 / Threshold',
    title: 'The Grand Entrance Gate',
    description:
      'Scroll forward as sculpted cedar and brass gates part along the lantern-lit limestone driveway.',
    range: [0.14, 0.27],
    jumpProgress: 0.19,
  },
  {
    id: 'building',
    index: '03',
    label: 'Main Resort',
    eyebrow: '03 / Architecture',
    title: 'Main Resort Pavilion',
    description:
      'Cantilevered teak eaves, reflecting lotus basins, and warm travertine walls open to the forest.',
    range: [0.28, 0.41],
    jumpProgress: 0.34,
  },
  {
    id: 'suite',
    index: '04',
    label: 'Guest Suite',
    eyebrow: '04 / Sanctuary',
    title: 'Luxury Guest Room',
    description:
      'Gliding inside the upper canopy suite—organic ivory linen, sculptural lounge seating, and endless views.',
    range: [0.42, 0.56],
    jumpProgress: 0.48,
  },
  {
    id: 'spa',
    index: '05',
    label: 'Spa & Wellness',
    eyebrow: '05 / Restoration',
    title: 'Premium Spa & Thermal Sanctuary',
    description:
      'Warm candlelight, carved limestone soaking waters, and tranquil treatment suites scented with cedar.',
    range: [0.57, 0.69],
    jumpProgress: 0.63,
  },
  {
    id: 'dining',
    index: '06',
    label: 'Fine Dining',
    eyebrow: '06 / Gastronomy',
    title: 'Open-Air Dining Pavilion',
    description:
      'Hanging brass lanterns, botanical chef counter, and jungle-facing tables opening onto the pool deck.',
    range: [0.7, 0.8],
    jumpProgress: 0.75,
  },
  {
    id: 'pool',
    index: '07',
    label: 'Infinity Pool',
    eyebrow: '07 / Horizon',
    title: 'Sunset Infinity Pool',
    description:
      'Shimmering mirror waters reflecting golden dusk light beside the poolside bar and teak sun deck.',
    range: [0.81, 0.9],
    jumpProgress: 0.855,
  },
  {
    id: 'finale',
    index: '08',
    label: 'Final View',
    eyebrow: '08 / Serenity Resort',
    title: 'Your Private Escape Into Paradise',
    description:
      'Fourteen secluded sanctuaries, mineral thermal waters, and an entire tropical valley held just for you.',
    range: [0.91, 1.0],
    jumpProgress: 0.99,
    isFinal: true,
  },
];

// Initial camera state at scroll progress = 0
export const INITIAL_RIG = {
  posX: 34,
  posY: 27,
  posZ: 56,
  lookX: 0,
  lookY: 3.5,
  lookZ: 4,
  fov: 46,
  gateOpen: 0, // 0 closed -> 1 wide open (~84 deg)
  balconyOpen: 0, // 0 closed -> 1 parted wide
  timeOfDay: 0, // 0 bright golden morning -> 1 warm glowing sunset dusk
};

// Keyframes mapped strictly in normalized timeline units [0..100]
// Every interior waypoint is mathematically cleared inside open portals (width >= 5m, height >= 3.6m).
export const CAMERA_KEYFRAMES = [
  // SCENE 01 — Jungle Aerial Intro (0 -> 13)
  { t: 0, posX: 34, posY: 27, posZ: 56, lookX: 0, lookY: 3.5, lookZ: 4, fov: 46, gateOpen: 0, balconyOpen: 0, timeOfDay: 0.0 },
  { t: 7, posX: 16, posY: 14, posZ: 44, lookX: 0, lookY: 3.8, lookZ: 12, fov: 46, gateOpen: 0, balconyOpen: 0, timeOfDay: 0.05 },
  { t: 13, posX: 2.2, posY: 5.0, posZ: 36, lookX: 0, lookY: 3.1, lookZ: 22, fov: 48, gateOpen: 0.05, balconyOpen: 0, timeOfDay: 0.09 },

  // SCENE 02 — Grand Entrance (13 -> 27): Both hinged gates physically swing open!
  { t: 17, posX: 0.0, posY: 3.3, posZ: 31.5, lookX: 0, lookY: 3.0, lookZ: 18, fov: 50, gateOpen: 0.92, balconyOpen: 0, timeOfDay: 0.14 },
  { t: 22, posX: 0.0, posY: 3.0, posZ: 23.0, lookX: 0, lookY: 3.6, lookZ: 2, fov: 50, gateOpen: 1.0, balconyOpen: 0, timeOfDay: 0.18 },
  { t: 27, posX: 0.0, posY: 3.2, posZ: 14.5, lookX: 0, lookY: 4.5, lookZ: -9, fov: 50, gateOpen: 1.0, balconyOpen: 0, timeOfDay: 0.22 },

  // SCENE 03 — Main Resort Building Exterior Sweep (27 -> 41)
  { t: 32, posX: -12.5, posY: 5.2, posZ: 10.5, lookX: 0, lookY: 4.6, lookZ: -9, fov: 48, gateOpen: 1.0, balconyOpen: 0, timeOfDay: 0.28 },
  { t: 37, posX: 11.5, posY: 5.8, posZ: 8.5, lookX: 0, lookY: 4.8, lookZ: -9, fov: 48, gateOpen: 1.0, balconyOpen: 0.25, timeOfDay: 0.34 },
  { t: 41.5, posX: 0.0, posY: 6.2, posZ: 3.8, lookX: -1.5, lookY: 5.8, lookZ: -10.5, fov: 52, gateOpen: 1.0, balconyOpen: 0.95, timeOfDay: 0.39 },

  // SCENE 04 — Luxury Guest Room (Floor 2: y=4.2..8.2) (41.5 -> 56)
  // Glides straight through wide open front balcony portal at z=-2
  { t: 45, posX: 0.0, posY: 6.05, posZ: -2.2, lookX: -3.2, lookY: 5.4, lookZ: -10.8, fov: 54, gateOpen: 1.0, balconyOpen: 1.0, timeOfDay: 0.44 },
  { t: 49, posX: 1.8, posY: 6.1, posZ: -6.8, lookX: -4.8, lookY: 5.3, lookZ: -11.2, fov: 54, gateOpen: 1.0, balconyOpen: 1.0, timeOfDay: 0.48 },
  { t: 52.5, posX: -2.2, posY: 6.0, posZ: -7.5, lookX: 5.2, lookY: 5.4, lookZ: -11.2, fov: 54, gateOpen: 1.0, balconyOpen: 1.0, timeOfDay: 0.52 },
  // Smooth descent through open central Grand Atrium stairwell (x:-2.8..2.8, z:-13..-4, open floor!)
  { t: 56, posX: 0.0, posY: 4.2, posZ: -8.5, lookX: -4.5, lookY: 2.0, lookZ: -10.5, fov: 54, gateOpen: 1.0, balconyOpen: 1.0, timeOfDay: 0.56 },

  // SCENE 05 — Premium Spa & Wellness (Floor 1 West Wing: x=-15.5..-3.0) (56 -> 69)
  { t: 59, posX: -1.6, posY: 2.25, posZ: -9.8, lookX: -9.5, lookY: 1.5, lookZ: -10.2, fov: 54, gateOpen: 1.0, balconyOpen: 1.0, timeOfDay: 0.6 },
  { t: 63, posX: -5.6, posY: 2.15, posZ: -7.2, lookX: -11.8, lookY: 1.2, lookZ: -10.5, fov: 54, gateOpen: 1.0, balconyOpen: 1.0, timeOfDay: 0.65 },
  { t: 66.5, posX: -8.4, posY: 2.15, posZ: -11.2, lookX: -12.6, lookY: 1.0, lookZ: -8.6, fov: 52, gateOpen: 1.0, balconyOpen: 1.0, timeOfDay: 0.69 },
  // Smooth exit east across central Atrium corridor toward Fine Dining
  { t: 69.5, posX: -1.5, posY: 2.2, posZ: -10.2, lookX: 8.5, lookY: 1.8, lookZ: -10.2, fov: 54, gateOpen: 1.0, balconyOpen: 1.0, timeOfDay: 0.72 },

  // SCENE 06 — Fine Dining Restaurant (Floor 1 East Wing: x=+3.0..+15.5) (69.5 -> 80)
  { t: 73, posX: 4.5, posY: 2.25, posZ: -10.0, lookX: 12.2, lookY: 1.8, lookZ: -10.2, fov: 54, gateOpen: 1.0, balconyOpen: 1.0, timeOfDay: 0.76 },
  { t: 76.5, posX: 8.2, posY: 2.2, posZ: -7.8, lookX: 12.4, lookY: 1.6, lookZ: -13.5, fov: 54, gateOpen: 1.0, balconyOpen: 1.0, timeOfDay: 0.8 },
  // Smoothly exit NORTH through wide open dining terrace portal at z=-18, x=6..12
  { t: 80.5, posX: 8.8, posY: 2.3, posZ: -16.2, lookX: 2.0, lookY: 1.4, lookZ: -25.5, fov: 54, gateOpen: 1.0, balconyOpen: 1.0, timeOfDay: 0.85 },

  // SCENE 07 — Infinity Swimming Pool (80.5 -> 90.5)
  { t: 84, posX: 8.8, posY: 2.35, posZ: -21.8, lookX: -5.5, lookY: 1.2, lookZ: -26.5, fov: 52, gateOpen: 1.0, balconyOpen: 1.0, timeOfDay: 0.9 },
  { t: 88, posX: -1.5, posY: 2.2, posZ: -29.2, lookX: 1.5, lookY: 2.6, lookZ: -11.5, fov: 50, gateOpen: 1.0, balconyOpen: 1.0, timeOfDay: 0.95 },
  { t: 91, posX: -11.5, posY: 5.5, posZ: -35.5, lookX: 0.5, lookY: 3.0, lookZ: -13.5, fov: 48, gateOpen: 1.0, balconyOpen: 1.0, timeOfDay: 0.98 },

  // SCENE 08 — Final Cinematic Resort View (91 -> 100)
  { t: 95.5, posX: 24, posY: 19, posZ: -46, lookX: 0, lookY: 3.2, lookZ: -10, fov: 46, gateOpen: 1.0, balconyOpen: 1.0, timeOfDay: 1.0 },
  { t: 100, posX: 4, posY: 26, posZ: -54, lookX: 0, lookY: 3.0, lookZ: -10, fov: 45, gateOpen: 1.0, balconyOpen: 1.0, timeOfDay: 1.0 },
];
