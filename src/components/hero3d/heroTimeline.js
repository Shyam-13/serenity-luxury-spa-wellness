// Calm, natural architectural walkthrough path — steady human Steadicam pacing.
// Consistent natural focal length (45-47 deg) with zero exaggerated trailer zoom.

export const HERO_SCENES = [
  {
    id: 'aerial',
    index: '01',
    label: 'Arrival',
    eyebrow: '01 / Arrival',
    title: 'Escape Into Something Extraordinary',
    subtitle: 'Discover a world where nature and luxury exist in perfect harmony.',
    range: [0.0, 0.145],
    isIntro: true,
  },
  {
    id: 'entrance',
    index: '02',
    label: 'Entrance',
    eyebrow: '02 / Threshold',
    title: 'The Resort Entrance',
    subtitle: 'Natural limestone, warm teak doors, and quiet landscaped stone walkways.',
    range: [0.15, 0.285],
  },
  {
    id: 'lobby',
    index: '03',
    label: 'Lobby',
    eyebrow: '03 / Grand Lobby',
    title: 'Open Living Sanctuary',
    subtitle: 'Double-height ceilings, honed travertine floors, and calm daylight views.',
    range: [0.29, 0.425],
  },
  {
    id: 'suite',
    index: '04',
    label: 'Guest Suite',
    eyebrow: '04 / Residence',
    title: 'Private Canopy Suite',
    subtitle: 'Tactile organic linen, warm timber slats, and floor-to-ceiling jungle views.',
    range: [0.43, 0.575],
  },
  {
    id: 'spa',
    index: '05',
    label: 'Spa & Bath',
    eyebrow: '05 / Restoration',
    title: 'Stone Bath Sanctuary',
    subtitle: 'Sculpted limestone soaking tub, brushed brass fixtures, and soft natural light.',
    range: [0.58, 0.725],
  },
  {
    id: 'pool',
    index: '06',
    label: 'Infinity Pool',
    eyebrow: '06 / Terrace',
    title: 'The Horizon Pool',
    subtitle: 'Calm mirror waters resting between volcanic slate and lush mountain forest.',
    range: [0.73, 0.865],
  },
  {
    id: 'reveal',
    index: '07',
    label: 'Overview',
    eyebrow: '07 / Serenity',
    title: 'Your Sanctuary. Your Escape.',
    subtitle: 'A quiet architectural retreat nestled within untouched tropical highlands.',
    range: [0.87, 1.0],
    isFinal: true,
  },
];

export const INITIAL_HERO_RIG = {
  posX: 20,
  posY: 16.5,
  posZ: 46,
  lookX: 0,
  lookY: 2.6,
  lookZ: 4,
  fov: 46,
  entryDoors: 0,
  poolSlider: 0,
  timeOfDay: 0.0, // 0 crisp natural late morning -> 1 soft warm golden afternoon
};

// Gentle, human-paced Steadicam keyframes — natural eye level indoors (~1.72 - 1.88m)
export const HERO_KEYFRAMES = [
  // SCENE 01 — Calm Aerial Approach
  { t: 0, posX: 20, posY: 16.5, posZ: 46, lookX: 0, lookY: 2.6, lookZ: 4, fov: 46, entryDoors: 0, poolSlider: 0, timeOfDay: 0.0 },
  { t: 8, posX: 8.5, posY: 9.0, posZ: 34, lookX: 0, lookY: 2.4, lookZ: 10, fov: 46, entryDoors: 0, poolSlider: 0, timeOfDay: 0.08 },
  { t: 15, posX: 0.4, posY: 2.75, posZ: 25.8, lookX: 0, lookY: 2.25, lookZ: 14, fov: 46, entryDoors: 0.06, poolSlider: 0, timeOfDay: 0.14 },

  // SCENE 02 — Entrance Approach (doors swing smoothly open)
  { t: 19.5, posX: 0.0, posY: 1.95, posZ: 20.6, lookX: 0, lookY: 2.05, lookZ: 8, fov: 46, entryDoors: 0.92, poolSlider: 0, timeOfDay: 0.2 },
  { t: 24, posX: 0.0, posY: 1.85, posZ: 13.5, lookX: 0, lookY: 2.0, lookZ: -4, fov: 46, entryDoors: 1.0, poolSlider: 0, timeOfDay: 0.26 },
  { t: 28.5, posX: 0.0, posY: 1.85, posZ: 4.0, lookX: 0, lookY: 2.15, lookZ: -11, fov: 46, entryDoors: 1.0, poolSlider: 0, timeOfDay: 0.32 },

  // SCENE 03 — Grand Lobby Walk (natural human eye level)
  { t: 33.5, posX: 0.0, posY: 1.82, posZ: -4.4, lookX: 0.2, lookY: 2.25, lookZ: -16, fov: 47, entryDoors: 1.0, poolSlider: 0, timeOfDay: 0.38 },
  { t: 38.5, posX: -1.4, posY: 1.8, posZ: -9.6, lookX: 3.4, lookY: 1.95, lookZ: -11.5, fov: 47, entryDoors: 1.0, poolSlider: 0, timeOfDay: 0.44 },
  { t: 43, posX: 3.8, posY: 1.8, posZ: -10.5, lookX: 10.6, lookY: 1.5, lookZ: -12.0, fov: 47, entryDoors: 1.0, poolSlider: 0, timeOfDay: 0.5 },

  // SCENE 04 — Luxury Guest Suite
  { t: 47.5, posX: 6.6, posY: 1.76, posZ: -9.8, lookX: 11.4, lookY: 1.38, lookZ: -12.2, fov: 47, entryDoors: 1.0, poolSlider: 0, timeOfDay: 0.55 },
  { t: 52, posX: 9.6, posY: 1.78, posZ: -15.4, lookX: 10.6, lookY: 1.5, lookZ: -25.0, fov: 46, entryDoors: 1.0, poolSlider: 0, timeOfDay: 0.6 },
  { t: 57.5, posX: 1.0, posY: 1.8, posZ: -16.2, lookX: -8.6, lookY: 1.45, lookZ: -13.6, fov: 47, entryDoors: 1.0, poolSlider: 0, timeOfDay: 0.66 },

  // SCENE 05 — Spa & Luxury Bathroom
  { t: 62.5, posX: -5.4, posY: 1.76, posZ: -14.6, lookX: -10.4, lookY: 1.15, lookZ: -11.8, fov: 47, entryDoors: 1.0, poolSlider: 0.1, timeOfDay: 0.72 },
  { t: 67.5, posX: -8.2, posY: 1.72, posZ: -10.4, lookX: -11.2, lookY: 1.32, lookZ: -13.4, fov: 47, entryDoors: 1.0, poolSlider: 0.58, timeOfDay: 0.78 },
  { t: 72.5, posX: -9.2, posY: 1.78, posZ: -16.2, lookX: -3.8, lookY: 1.25, lookZ: -25.5, fov: 46, entryDoors: 1.0, poolSlider: 1.0, timeOfDay: 0.84 },

  // SCENE 06 — Infinity Swimming Pool Terrace
  { t: 77, posX: -9.2, posY: 1.8, posZ: -21.2, lookX: 5.0, lookY: 1.15, lookZ: -27.2, fov: 46, entryDoors: 1.0, poolSlider: 1.0, timeOfDay: 0.88 },
  { t: 82, posX: -2.0, posY: 1.78, posZ: -27.8, lookX: 9.2, lookY: 1.3, lookZ: -24.5, fov: 46, entryDoors: 1.0, poolSlider: 1.0, timeOfDay: 0.93 },
  { t: 86.5, posX: 9.2, posY: 3.8, posZ: -35.2, lookX: -0.8, lookY: 2.3, lookZ: -15.5, fov: 45, entryDoors: 1.0, poolSlider: 1.0, timeOfDay: 0.97 },

  // SCENE 07 — Calm Final Architectural Overview
  { t: 93.5, posX: 20, posY: 13.5, posZ: -44, lookX: 0, lookY: 2.4, lookZ: -13, fov: 45, entryDoors: 1.0, poolSlider: 1.0, timeOfDay: 1.0 },
  { t: 100, posX: 5, posY: 18.5, posZ: -49, lookX: 0, lookY: 2.2, lookZ: -12, fov: 45, entryDoors: 1.0, poolSlider: 1.0, timeOfDay: 1.0 },
];
