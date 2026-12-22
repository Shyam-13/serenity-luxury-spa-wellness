import philosophyStone from '../assets/philosophy-stone.jpg';
import treatmentMassage from '../assets/treatment-massage.jpg';
import treatmentRitual from '../assets/treatment-ritual.jpg';
import treatmentHydro from '../assets/treatment-hydro.jpg';
import programHolistic from '../assets/program-holistic.jpg';
import villaCanopy from '../assets/villa-canopy.jpg';
import villaPavilion from '../assets/villa-pavilion.jpg';
import yogaPavilion from '../assets/yoga-pavilion.jpg';
import diningCuisine from '../assets/dining-cuisine.jpg';
import diningTerrace from '../assets/dining-terrace.jpg';
import experienceNature from '../assets/experience-nature.jpg';
import experienceTea from '../assets/experience-tea.jpg';
import packageRetreat from '../assets/package-retreat.jpg';

export const PHILOSOPHY_DATA = {
  image: philosophyStone,
  pillars: [
    {
      index: '01',
      title: 'Earth & Botanicals',
      description:
        'Wild-harvested highland roots, volcanic clays, and cold-pressed botanical oils blended fresh each morning in our apothecary.',
    },
    {
      index: '02',
      title: 'Mineral Waters',
      description:
        'Gravity-fed spring water filtered through ancient limestone cascades into thermal soaking tubs and serene reflecting courts.',
    },
    {
      index: '03',
      title: 'Unrushed Time',
      description:
        'No clocks in treatment pavilions. Every session begins with breathwork and ends in quiet herbal tea overlooking the canopy.',
    },
  ],
};

export const TREATMENTS = [
  {
    id: 'restorative-massage',
    index: '01',
    category: 'Bodywork & Stillness',
    title: 'Highland Deep Restoration',
    duration: '90 / 120 Min',
    price: '$290',
    image: treatmentMassage,
    alt: 'Serene couples massage suite dressed in soft ivory organic linen overlooking a tropical garden',
    summary:
      'Slow rhythmic meridian pressure using warm vetiver and sandalwood oil to release chronic tension and quiet the nervous system.',
    details: [
      'Private garden arrival & foot bath with kaffir lime and sea salt',
      'Full-body slow myofascial and acupressure sequence',
      'Warm herbal poultice along the spine and shoulders',
      'Closing sound resonance and organic ginger infusion',
    ],
  },
  {
    id: 'volcanic-ritual',
    index: '02',
    category: 'Ancient Alchemical Ritual',
    title: 'Basalt Stone & Oil Ceremony',
    duration: '120 Min',
    price: '$340',
    image: treatmentRitual,
    alt: 'Smooth dark basalt hot stones, amber apothecary bottles, and rolled cream linen towels on a teak tray',
    summary:
      'Heated river basalt stones glide over warm botanical compresses, drawing out fatigue while grounding mind and muscle.',
    details: [
      'Dry silk brushing to awaken lymphatic circulation',
      'Heated basalt stone placement along energy centers',
      'Warm turmeric, jasmine, and cold-pressed coconut oil anointing',
      'Extended cranial stillness massage in candlelight',
    ],
  },
  {
    id: 'thermal-hydrotherapy',
    index: '03',
    category: 'Spring Water Sanctuary',
    title: 'Forest Thermal Immersion',
    duration: '75 Min',
    price: '$240',
    image: treatmentHydro,
    alt: 'Secluded outdoor limestone hydrotherapy thermal pool surrounded by ferns and rising morning steam',
    summary:
      'An open-air progression through mineral-rich warm spring waters, cool bamboo rain showers, and mossy garden rest beds.',
    details: [
      'Guided contrast immersion between 39°C mineral pool and cool spring',
      'Eucalyptus steam chamber nestled beneath volcanic stone',
      'Hydrating botanical mist and mineral electrolyte elixir',
      'Uninterrupted forest listening meditation on heated stone loungers',
    ],
  },
];

export const PROGRAMS = [
  {
    id: '3-day',
    days: '3 Days',
    name: 'Quiet Reset',
    subtitle: 'Release travel fatigue and restore calm.',
    investment: 'From $2,850',
    focus: 'Sleep, gentle bodywork & nervous system recalibration',
    description:
      'An intentional long weekend crafted for busy minds seeking immediate depth, deeper sleep, and quiet reconnection to natural daylight rhythms.',
    inclusions: [
      'Private wellness consultation & botanical profile',
      'Two 90-minute signature spa rituals',
      'Daily sunrise yoga & guided evening breathwork',
      'Seasonal plant-forward breakfast, lunch & dinner',
    ],
    rhythm: [
      { time: '06:30', label: 'Dawn Pranayama in the Bamboo Shala' },
      { time: '10:30', label: 'Forest Thermal Immersion & Herbal Infusion' },
      { time: '16:00', label: 'Highland Deep Restoration Massage' },
      { time: '19:30', label: 'Candlelit Botanical Tasting Dinner' },
    ],
  },
  {
    id: '5-day',
    days: '5 Days',
    name: 'Elemental Balance',
    subtitle: 'Realign digestion, movement, and sleep.',
    investment: 'From $4,600',
    focus: 'Metabolic ease, mobility & restorative energy',
    description:
      'Five unhurried days uniting traditional holistic therapies, personalized culinary nourishment, and guided forest bathing to build lasting vitality.',
    inclusions: [
      'Comprehensive vitality & circadian assessment',
      'Four bespoke spa & hydrotherapy ceremonies',
      'Private movement & sound healing sessions',
      'Custom anti-inflammatory culinary plan',
    ],
    rhythm: [
      { time: '06:45', label: 'Private Vinyasa & Mobility Flow' },
      { time: '09:30', label: 'Guided Bamboo Grove Forest Bathing' },
      { time: '15:00', label: 'Basalt Stone & Oil Ceremony' },
      { time: '18:00', label: 'Twilight Singing Bowl Resonance' },
    ],
  },
  {
    id: '7-day',
    days: '7 Days',
    name: 'Deep Renewal',
    subtitle: 'A full-spectrum return to equilibrium.',
    investment: 'From $6,450',
    focus: 'Cellular restoration, stillness & sustained clarity',
    description:
      'Our flagship immersion. Guided day by day by a dedicated wellness practitioner, blending ancient restorative therapies with gentle modern science.',
    inclusions: [
      'Daily private practitioner check-ins & herbal protocols',
      'Six tailored spa, lymphatic & thermal rituals',
      'Private lakefront tea ceremony & highland walk',
      'Take-home botanical apothecary & sleep ritual kit',
    ],
    rhythm: [
      { time: '06:30', label: 'Silent Sunrise Meditation & Tea' },
      { time: '11:00', label: 'Botanical Apothecary Blending Workshop' },
      { time: '15:30', label: 'Lymphatic Renewal & Mineral Wrap' },
      { time: '19:00', label: 'Restorative Farm-to-Table Supper' },
    ],
  },
  {
    id: '14-day',
    days: '14 Days',
    name: 'Art of Longevity',
    subtitle: 'A transformative fortnight of quiet living.',
    investment: 'From $12,200',
    focus: 'Long-term resilience, calm & mindful habit architecture',
    description:
      'Two unhurried weeks held in complete privacy, allowing the body and nervous system to shed accumulated stress and establish a calmer rhythm of life.',
    inclusions: [
      'Dedicated holistic physician & private butler care',
      'Twelve customized treatments & contrast therapies',
      'Bi-weekly culinary consultations with our head chef',
      'Six-month post-departure mindfulness continuation plan',
    ],
    rhythm: [
      { time: '06:30', label: 'Gentle Tai Chi & Valley Breathwork' },
      { time: '10:00', label: 'Tailored Curative Bodywork Session' },
      { time: '16:30', label: 'Lakeside Contemplation & Herbal Tea' },
      { time: '20:30', label: 'Guided Yoga Nidra Sleep Preparation' },
    ],
  },
];

export const PROGRAM_MEDIA = programHolistic;

export const VILLAS = [
  {
    id: 'canopy-villa',
    index: '01',
    name: 'Canopy Pool Villa',
    tagline: 'Suspended above the misty emerald valley.',
    size: '185 m²',
    guests: '2 Guests',
    rate: '$1,250 / night',
    image: villaCanopy,
    alt: 'Cliffside luxury jungle villa with cantilevered stone infinity plunge pool and misty green valley view',
    description:
      'Cantilevered effortlessly beyond the forest ridge, this single-pavilion sanctuary pairs floor-to-ceiling frameless glass with a heated dark-stone infinity plunge pool and weathered teak sun deck.',
    features: ['Heated Infinity Plunge Pool', 'Outdoor Rain Shower', 'Private Sunrise Deck', 'Organic Linen Bedding'],
  },
  {
    id: 'lotus-pavilion',
    index: '02',
    name: 'Lotus Water Pavilion',
    tagline: 'Floating quietly over mirror-still lotus ponds.',
    size: '240 m²',
    guests: '2–4 Guests',
    rate: '$1,780 / night',
    image: villaPavilion,
    alt: 'Secluded curved teak rainforest water pavilion glowing warmly over a dark lotus pond at twilight',
    description:
      'Crowned by a hand-curved teak vault and surrounded on three sides by tranquil water lilies, our signature pavilion invites dawn listening, candlelit soaking, and unhurried private dining.',
    features: ['Private Lotus Pond Veranda', 'Vaulted Teak Living Salon', 'Carved Travertine Soaking Tub', 'Dedicated Sanctuary Host'],
  },
];

export const YOGA_MEDIA = yogaPavilion;

export const YOGA_SCHEDULE = [
  {
    time: '06:15',
    title: 'Dawn Pranayama',
    detail: 'Gentle breath awareness as morning mist lifts across the valley.',
  },
  {
    time: '07:30',
    title: 'Slow Valley Vinyasa',
    detail: 'Unhurried fluid movement rooted in alignment and natural warmth.',
  },
  {
    time: '16:30',
    title: 'Yin & Deep Fascia',
    detail: 'Supported long holds releasing tension through hips, spine, and breath.',
  },
  {
    time: '18:30',
    title: 'Sound & Stillness',
    detail: 'Hand-hammered bronze bowls echoing softly beneath the curved bamboo roof.',
  },
];

export const DINING_DATA = {
  cuisineImage: diningCuisine,
  terraceImage: diningTerrace,
  courses: [
    {
      name: 'Garden Harvest Bowl',
      note: 'Charred heirloom roots, sprouted legumes, avocado, tahini-yuzu emulsion',
      tag: 'Botanical',
    },
    {
      name: 'Wild Sea Bass & Fennel Broth',
      note: 'Steamed gently with lemongrass, young ginger, micro herbs, and cold-pressed olive oil',
      tag: 'Coastal',
    },
    {
      name: 'Saffron & Turmeric Elixir',
      note: 'Warm house-infused golden tonic with raw forest honey and black peppercorn',
      tag: 'Tonic',
    },
    {
      name: 'Cacao, Cardamom & Coconut Tart',
      note: 'Single-origin dark cacao ganache over toasted almond and date crust',
      tag: 'Refined-Sugar Free',
    },
  ],
};

export const EXPERIENCES = [
  {
    id: 'forest-bathing',
    category: 'Nature',
    duration: '2 Hours',
    title: 'Guided Forest Bathing',
    image: experienceNature,
    alt: 'Sunlit mossy stone trail winding peacefully through towering green bamboo groves and ferns',
    description:
      'Walk slowly through private bamboo groves and ancient mossy ravines with a local naturalist, awakening every sense through silence, scent, and dappled canopy light.',
  },
  {
    id: 'tea-ceremony',
    category: 'Culture',
    duration: '90 Min',
    title: 'Lakeside Botanical Tea Ceremony',
    image: experienceTea,
    alt: 'Minimalist ceramic teapot pouring warm amber herbal tea overlooking a misty mountain lake',
    description:
      'An intimate seated ritual beside the highland water featuring hand-picked chamomile, lemongrass, and wild mountain leaves steeped in handmade stoneware.',
  },
];

export const EXPERIENCE_CATEGORIES = ['All', 'Nature', 'Culture', 'Thermal', 'Rest'];

export const EXTRA_ACTIVITIES = [
  {
    category: 'Thermal',
    title: 'Midnight Stargazing Soak',
    duration: '60 Min',
    detail: 'Private candlelit mineral bath scented with wild cedarwood beneath clear mountain skies.',
  },
  {
    category: 'Rest',
    title: 'Digital Stillness Sabbatical',
    duration: 'Full Stay',
    detail: 'Optional lockbox arrival with analog journals, linen robes, and curated vinyl listening rooms.',
  },
  {
    category: 'Nature',
    title: 'Sunrise Ridge Walk',
    duration: '2.5 Hours',
    detail: 'Quiet ascent above the cloud line concluding with fresh coconut water and valley views.',
  },
  {
    category: 'Culture',
    title: 'Clay & Ceramic Meditation',
    duration: '2 Hours',
    detail: 'Hand-building serene stoneware vessels alongside our resident highland artisan.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'I arrived carrying a year of quiet exhaustion and left feeling as though someone had softly turned the volume down on the entire world. The architecture alone slows your breathing.',
    author: 'Elena Lindqvist',
    origin: 'Stockholm, Sweden',
    stay: '7-Day Deep Renewal',
  },
  {
    quote:
      'Nothing at Serenity asks for your attention. The warm stone pool at dawn, the smell of wet cedar and eucalyptus, the unhurried kindness of every host—it stays with you for months.',
    author: 'Julian Mercer',
    origin: 'London, United Kingdom',
    stay: 'Lotus Water Pavilion',
  },
  {
    quote:
      'We have stayed at sanctuaries across Kyoto, Tuscany, and the Alps, yet Serenity holds a rare stillness that feels deeply honest, unforced, and profoundly restorative.',
    author: 'Claire & Marcus Chen',
    origin: 'Singapore',
    stay: '5-Day Elemental Balance',
  },
];

export const PACKAGE_IMAGE = packageRetreat;

export const PACKAGES = [
  {
    id: 'solstice-escape',
    label: 'Seasonal Offering',
    title: 'The Quiet Escape',
    nights: '3 Nights · Canopy Pool Villa',
    price: '$3,450',
    per: 'per couple',
    featured: false,
    includes: [
      'Private airport sanctuary transfer',
      'Daily organic breakfast & afternoon herbal tea',
      'Two 90-minute Highland Restoration massages',
      'Complimentary thermal pool & yoga shala access',
    ],
  },
  {
    id: 'couples-sanctuary',
    label: 'Most Sought After',
    title: 'Sanctuary For Two',
    nights: '5 Nights · Lotus Water Pavilion',
    price: '$6,800',
    per: 'per couple',
    featured: true,
    includes: [
      'Dedicated host & welcome botanical ritual',
      'Private candlelit 5-course garden tasting dinner',
      'Couples Basalt Stone Ceremony & mineral soak',
      'Private sunrise lakeside tea ceremony',
    ],
  },
  {
    id: 'solo-stillness',
    label: 'Personal Retreat',
    title: 'Return To Stillness',
    nights: '7 Nights · Canopy Pool Villa',
    price: '$5,950',
    per: 'single occupancy',
    featured: false,
    includes: [
      'Tailored holistic wellness roadmap',
      'Daily private breathwork or sound healing',
      'Four restorative spa & lymphatic rituals',
      'All seasonal farm-to-table dining included',
    ],
  },
];
