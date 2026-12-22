import heroSanctuary from '../assets/hero-sanctuary.jpg';
import heroInterior from '../assets/hero-interior.jpg';
import heroSplit from '../assets/hero-split.jpg';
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

export const MEDIA = {
  heroSanctuary,
  heroInterior,
  heroSplit,
  philosophyStone,
  treatmentMassage,
  treatmentRitual,
  treatmentHydro,
  programHolistic,
  villaCanopy,
  villaPavilion,
  yogaPavilion,
  diningCuisine,
  diningTerrace,
  experienceNature,
  experienceTea,
  packageRetreat,
};

export const TREATMENT_CATEGORIES = [
  'All',
  'Massage Therapy',
  'Body Treatments',
  'Facial Treatments',
  'Aromatherapy',
  'Relaxation Therapies',
];

export const TREATMENTS = [
  {
    slug: 'highland-deep-restoration',
    title: 'Highland Deep Restoration',
    category: 'Massage Therapy',
    duration: '90 / 120 Min',
    price: 290,
    featured: true,
    image: treatmentMassage,
    alt: 'Serene couples massage suite dressed in ivory organic linen overlooking a lush tropical courtyard',
    shortDescription:
      'Slow rhythmic meridian pressure using warm vetiver and sandalwood oil to release chronic tension and quiet the nervous system.',
    fullDescription:
      'Designed as an antidote to long-haul travel and modern mental fatigue, Highland Deep Restoration unites traditional myofascial release with long, unhurried Balinese palm strokes. Each session begins in a sunlit courtyard pavilion with a warm kaffir-lime foot bath before transitioning into deeply grounding bodywork along the spine, neck, and shoulders.',
    benefits: [
      'Unwinds chronic muscular guarding in the back and shoulders',
      'Lowers resting nervous system arousal for deeper restorative sleep',
      'Improves circulation and lymphatic flow using warm botanical oils',
      'Leaves the mind calm, unhurried, and quietly clear',
    ],
    steps: [
      'Botanical arrival inhalation and kaffir-lime sea salt foot soak',
      'Guided three-minute diaphragmatic breath settling',
      'Full-body slow myofascial and acupressure massage sequence',
      'Warm herbal compress along cervical and lumbar pathways',
      'Closing bronze singing bowl resonance and warm ginger tea',
    ],
    therapistNote:
      'Best booked in the late afternoon so you can drift directly into twilight rest or a warm bath afterward.',
  },
  {
    slug: 'basalt-stone-oil-ceremony',
    title: 'Basalt Stone & Oil Ceremony',
    category: 'Body Treatments',
    duration: '120 Min',
    price: 340,
    featured: true,
    image: treatmentRitual,
    alt: 'Smooth dark volcanic basalt stones, amber apothecary dropper bottles, and cream towels on a weathered teak tray',
    shortDescription:
      'Heated volcanic river stones glide over warm botanical compresses, drawing out deep fatigue while grounding mind and muscle.',
    fullDescription:
      'Harnessing smooth river basalt warmed gently in mineral water, this two-hour body ceremony pairs slow thermal compression with cold-pressed turmeric, jasmine, and highland coconut oil. Radiant heat penetrates deep into tired fascia without heavy pressure, making it ideal for guests seeking soothing warmth and stillness.',
    benefits: [
      'Deep thermal relaxation without aggressive deep-tissue strain',
      'Nourishes dry skin with unrefined organic highland oils',
      'Encourages grounding calm and emotional equilibrium',
      'Supports joint comfort after flights or mountain walks',
    ],
    steps: [
      'Dry raw-silk body brushing to awaken surface circulation',
      'Placement of warmed basalt stones along spinal energy centers',
      'Flowing stone-guided oil anointing across limbs and back',
      'Warm linen wrap with delicate jasmine steam inhalation',
      'Slow cranial stillness massage in quiet candlelight',
    ],
    therapistNote:
      'Our stones are warmed to a tailored temperature checked directly with you before every stage.',
  },
  {
    slug: 'forest-thermal-immersion',
    title: 'Forest Thermal Immersion',
    category: 'Relaxation Therapies',
    duration: '75 Min',
    price: 240,
    featured: true,
    image: treatmentHydro,
    alt: 'Secluded outdoor limestone hydrotherapy thermal pool surrounded by ferns and rising golden morning steam',
    shortDescription:
      'An open-air contrast bathing ritual moving between warm spring mineral pools, cool bamboo rain, and mossy garden rest.',
    fullDescription:
      'Set quietly inside our sheltered ravine courtyard, Forest Thermal Immersion revives the ancient discipline of contrast hydrotherapy. Guided alternation between warm 39°C gravity-fed limestone pools, eucalyptus steam, and cool spring cascades revitalizes vascular tone while enveloping you in birdsong and mist.',
    benefits: [
      'Stimulates healthy circulation and immune resilience',
      'Clears respiratory pathways with fresh crushed eucalyptus',
      'Eases muscle soreness gently through mineral buoyancy',
      'Cultivates mindful sensory presence in open air',
    ],
    steps: [
      'Warm herbal rinse and mineral hydration elixir',
      'Fifteen-minute immersion in 39°C limestone spring bath',
      'Eucalyptus-infused steam chamber beneath volcanic stone',
      'Invigorating cool bamboo cascade shower',
      'Heated stone daybed rest accompanied by valley birdsong',
    ],
    therapistNote:
      'Ideal on day one of your stay or immediately following our guided bamboo grove walk.',
  },
  {
    slug: 'botanical-luminance-facial',
    title: 'Botanical Luminance Facial',
    category: 'Facial Treatments',
    duration: '75 Min',
    price: 265,
    featured: false,
    image: philosophyStone,
    alt: 'Minimalist ceramic vessel with golden botanical oil, smooth travertine stones, and fresh eucalyptus in warm sunlight',
    shortDescription:
      'A gentle sculptural facial uniting cold-pressed seed oils, jade lymphatic drainage, and mineral clay nourishment.',
    fullDescription:
      'Crafted exclusively with small-batch botanical infusions prepared each morning in our apothecary, this deeply restorative facial softens facial tension, boosts micro-circulation, and restores calm luminosity without harsh acids or synthetic fragrance.',
    benefits: [
      'Visibly de-puffs eye contours and relaxes jaw tension',
      'Restores lipid barrier suppleness with pure cold-pressed oils',
      'Softens stress-induced dullness for quiet natural radiance',
      'Includes neck, décolletage, and temple meridian release',
    ],
    steps: [
      'Chamomile milk double cleanse and warm linen towel press',
      'Gentle highland rice enzyme polish for smooth texture',
      'Extended sculptural lymphatic massage with golden rosehip oil',
      'Mineral kaolin and aloe soothing botanical mask',
      'Cooling jade eye ritual and hydrating floral mist finish',
    ],
    therapistNote:
      'Formulated safe for sensitive skin; zero artificial fragrance or essential oil overload.',
  },
  {
    slug: 'sacred-aroma-stillness',
    title: 'Sacred Aroma Stillness',
    category: 'Aromatherapy',
    duration: '90 Min',
    price: 275,
    featured: false,
    image: experienceTea,
    alt: 'Handmade ceramic teapot pouring amber herbal infusion overlooking a calm misty mountain lake',
    shortDescription:
      'Bespoke scent profiling followed by feather-soft aromatherapy bodywork using wild bergamot, cedarwood, and neroli.',
    fullDescription:
      'Begin with a quiet olfactory consultation to select the three organic botanical essences your body gravitates toward that day. Blended warm into organic jojoba, those oils guide a fluid, hypnotic massage crafted to quiet racing thoughts.',
    benefits: [
      'Personalized aromatic blend tailored to your emotional state',
      'Gently calms mild anxiety and restless mental loops',
      'Hydrates skin with velvety fast-absorbing organic jojoba',
      'Includes a miniature roller bottle of your blend to take home',
    ],
    steps: [
      'Mindful scent selection ritual using raw botanical absolutes',
      'Warm mist inhalation and gentle neck release',
      'Ninety-minute enveloping aromatherapy flow massage',
      'Quiet tea service featuring your matching herbal infusion',
    ],
    therapistNote:
      'Guests often pair this with our evening Yin practice or quiet journaling in the lounge.',
  },
  {
    slug: 'canopy-couples-retreat',
    title: 'Canopy Couples Sanctuary',
    category: 'Relaxation Therapies',
    duration: '150 Min',
    price: 620,
    featured: false,
    image: heroInterior,
    alt: 'Carved warm travertine soaking tub filled with floating frangipani blossoms framed by sheer ivory linen curtains',
    shortDescription:
      'A private pavilion ritual for two featuring synchronized restorative massage, floral travertine soaking bath, and dusk tea.',
    fullDescription:
      'Reserved exclusively for two inside our panoramic courtyard soaking suite, this extended celebration of shared stillness begins with warm herbal foot cleansing, flows into synchronized side-by-side bodywork, and concludes in a deep travertine bath scattered with fresh white frangipani.',
    benefits: [
      'Two and a half uninterrupted hours in a private forest suite',
      'Synchronized custom pressure massage tailored to each guest',
      'Deep warm travertine soaking bath infused with mineral salts',
      'Seasonal botanical fruit platter and warm spiced elixir service',
    ],
    steps: [
      'Private terrace welcome and floral foot ritual for two',
      'Ninety-minute synchronized Highland Deep Restoration massage',
      'Full-body organic sandalwood and raw honey polish',
      'Forty-minute candlelit soaking bath overlooking misty palms',
    ],
    therapistNote:
      'Reserve at least 48 hours in advance for golden-hour twilight availability.',
  },
  {
    slug: 'volcanic-clay-detox-wrap',
    title: 'Volcanic Clay & Aloe Wrap',
    category: 'Body Treatments',
    duration: '90 Min',
    price: 255,
    featured: false,
    image: experienceNature,
    alt: 'Sunlit mossy forest bathing pathway winding peacefully through towering green bamboo groves',
    shortDescription:
      'Mineral-rich highland clay and cooling organic aloe soothe sun-weary skin while gently drawing out surface impurities.',
    fullDescription:
      'Rich in silica, magnesium, and trace volcanic minerals, our silky clay cocoon restores balance to tired, dehydrated skin. While wrapped in warm breathable organic linen, receive an unhurried scalp and temple pressure massage.',
    benefits: [
      'Calms warmth and replenishes depleted skin moisture',
      'Refines overall skin softness with gentle mineral exfoliation',
      'Provides deep full-body stillness during the warm wrap phase',
      'Finished with lightweight soothing moringa seed oil',
    ],
    steps: [
      'Fine volcanic pumice and sea-salt dry smoothing polish',
      'Application of warm highland clay and freshly pressed aloe',
      'Warm organic cotton cocoon with quiet scalp massage',
      'Rain shower rinse and organic moringa hydration ritual',
    ],
    therapistNote:
      'An especially lovely reset after days spent exploring the coast or highland trails.',
  },
  {
    slug: 'sound-breath-alignment',
    title: 'Sound & Breath Alignment',
    category: 'Relaxation Therapies',
    duration: '60 Min',
    price: 195,
    featured: false,
    image: yogaPavilion,
    alt: 'Curved open-air bamboo yoga pavilion overlooking misty green hills bathed in golden sunrise rays',
    shortDescription:
      'Private guided pranayama paired with hand-hammered bronze singing bowls in our open-air bamboo sanctuary.',
    fullDescription:
      'Resting supported on soft ivory linen bolsters beneath the curved timber roof, allow resonant harmonic tones and gentle breath cues to guide your brainwaves effortlessly toward restorative alpha and theta calm.',
    benefits: [
      'Down-regulates stress hormones without physical exertion',
      'Deepens breathing capacity and thoracic relaxation',
      'Provides effortless mental clarity after intense travel',
      'Held privately for one or two guests inside the shala',
    ],
    steps: [
      'Intention setting and posture support with organic bolsters',
      'Guided alternate-nostril and box-breath calibration',
      'Thirty-five-minute live acoustic bronze bowl immersion',
      'Silent re-grounding with warm lemongrass infusion',
    ],
    therapistNote:
      'Offered exclusively at sunrise (06:15) and dusk (18:30) for natural valley acoustics.',
  },
];

export const SHOWCASE_ITEMS = [
  {
    id: 'sc-1',
    index: '01',
    tag: 'Signature Ritual',
    title: 'Highland Deep Restoration',
    subtitle: '90 / 120 Min · $290',
    image: treatmentMassage,
    slug: 'highland-deep-restoration',
  },
  {
    id: 'sc-2',
    index: '02',
    tag: 'Thermal Sanctuary',
    title: 'Forest Thermal Immersion',
    subtitle: '75 Min · $240',
    image: treatmentHydro,
    slug: 'forest-thermal-immersion',
  },
  {
    id: 'sc-3',
    index: '03',
    tag: 'Stone & Heat',
    title: 'Basalt Stone Ceremony',
    subtitle: '120 Min · $340',
    image: treatmentRitual,
    slug: 'basalt-stone-oil-ceremony',
  },
  {
    id: 'sc-4',
    index: '04',
    tag: 'Shared Stillness',
    title: 'Canopy Couples Sanctuary',
    subtitle: '150 Min · $620',
    image: heroInterior,
    slug: 'canopy-couples-retreat',
  },
  {
    id: 'sc-5',
    index: '05',
    tag: 'Movement & Breath',
    title: 'Bamboo Shala Resonance',
    subtitle: '60 Min · $195',
    image: yogaPavilion,
    slug: 'sound-breath-alignment',
  },
];

export const WELLNESS_PROGRAMS = [
  {
    id: 'personalized-balance',
    label: 'Personalized Wellness',
    title: 'Elemental Balance Retreat',
    duration: '5 Days / 4 Nights',
    price: '$4,600',
    per: 'per guest',
    image: programHolistic,
    summary:
      'Five unhurried days uniting individualized holistic therapies, circadian sleep coaching, forest bathing, and tailored botanical dining.',
    highlights: [
      'One-on-one arrival vitality & sleep consultation',
      'Four customized 90-minute spa & thermal treatments',
      'Daily sunrise movement & guided evening sound bath',
      'Seasonal anti-inflammatory culinary plan',
    ],
  },
  {
    id: 'couples-sanctuary',
    label: 'Couples Spa Experience',
    title: 'Sanctuary For Two',
    duration: '3 Days / 2 Nights',
    price: '$3,950',
    per: 'per couple',
    image: villaPavilion,
    summary:
      'A quiet celebration of shared presence inside a private lotus water pavilion with synchronized rituals and candlelit dining.',
    highlights: [
      'Lotus Water Pavilion with private soaking veranda',
      'Canopy Couples Sanctuary 150-minute bath ritual',
      'Private lakeside botanical tea ceremony at dawn',
      'Five-course candlelit garden tasting supper',
    ],
  },
  {
    id: 'relaxation-package',
    label: 'Relaxation Package',
    title: 'The Quiet Reset',
    duration: '3 Days / 2 Nights',
    price: '$2,850',
    per: 'per guest',
    image: villaCanopy,
    summary:
      'Created for busy minds craving immediate depth—unwinding nervous system fatigue with warm stone work, thermal pools, and deep sleep.',
    highlights: [
      'Canopy Pool Villa with heated infinity plunge pool',
      'Highland Deep Restoration & Forest Thermal Immersion',
      'Daily organic breakfast and afternoon herbal elixir',
      'Private round-trip sanctuary chauffeur transfer',
    ],
  },
  {
    id: 'full-day-retreat',
    label: 'Full-Day Wellness Retreat',
    title: 'Day Of Complete Stillness',
    duration: '1 Full Day (09:00 – 18:00)',
    price: '$790',
    per: 'per guest',
    image: packageRetreat,
    summary:
      'An enveloping single-day sanctuary visit offering complete access to our thermal waters, apothecary rituals, yoga shala, and botanical kitchen.',
    highlights: [
      'Private welcome herbal ritual & guided forest walk',
      'Full access to thermal mineral springs & steam room',
      'Basalt Stone Ceremony or Botanical Luminance Facial',
      'Three-course seasonal lunch & sunset sound meditation',
    ],
  },
];

export const SPACES = [
  {
    id: 'sp-1',
    title: 'The Reflecting Arrival Court',
    category: 'Nature & Pavilions',
    meta: 'Outdoor Arrival · Limestone & Cedar',
    image: heroSplit,
    description: 'Stepping stones crossing mirror-still water bordered by ferns and brass lanterns.',
  },
  {
    id: 'sp-2',
    title: 'Canopy Massage Suites',
    category: 'Treatment Rooms',
    meta: '68 m² Private Suites · Courtyard View',
    image: treatmentMassage,
    description: 'Lime-wash plaster walls, warm teak beds, and sheer linen curtains open to garden mist.',
  },
  {
    id: 'sp-3',
    title: 'Travertine Soaking Sanctuary',
    category: 'Treatment Rooms',
    meta: 'Private Bath Pavilion · Spring Water',
    image: heroInterior,
    description: 'Hand-carved stone soaking tub positioned above untouched emerald rainforest canopy.',
  },
  {
    id: 'sp-4',
    title: 'Sunken Thermal Springs',
    category: 'Thermal & Water',
    meta: '39°C Mineral Pool · Open Air',
    image: treatmentHydro,
    description: 'Gravity-fed warm mineral waters encircled by mossy boulders and bamboo cascades.',
  },
  {
    id: 'sp-5',
    title: 'Curved Bamboo Yoga Shala',
    category: 'Nature & Pavilions',
    meta: 'Elevated Ridge · Dawn Light',
    image: yogaPavilion,
    description: 'Sculptural open-air bamboo pavilion overlooking sweeping misty valley horizons.',
  },
  {
    id: 'sp-6',
    title: 'Lotus Water Pavilion Lounge',
    category: 'Lounges',
    meta: 'Twilight Deck · Quiet Tea Salon',
    image: villaPavilion,
    description: 'Warm amber timber interiors cantilevered effortlessly over still lotus ponds.',
  },
  {
    id: 'sp-7',
    title: 'Botanical Dining Terrace',
    category: 'Lounges',
    meta: 'Seasonal Table · Garden Harvest',
    image: diningTerrace,
    description: 'Intimate candlelit table service showcasing morning-picked organic produce.',
  },
  {
    id: 'sp-8',
    title: 'Infinity Horizon Pool',
    category: 'Thermal & Water',
    meta: 'Heated Saltwater · Sunset View',
    image: heroSanctuary,
    description: 'Mirror-flat emerald water merging softly into the morning mountain mist.',
  },
];

export const SPACE_CATEGORIES = ['All', 'Treatment Rooms', 'Thermal & Water', 'Lounges', 'Nature & Pavilions'];

export const WHY_CHOOSE_US = [
  {
    index: '01',
    title: 'Freshly Blended Apothecary',
    text: 'Every oil, compress, and botanical polish is cold-pressed and blended daily in small batches—never bottled or synthetic.',
  },
  {
    index: '02',
    title: 'Unhurried Private Suites',
    text: 'With only fourteen private pavilions across thirty-eight acres, you never rush through shared waiting rooms or crowded corridors.',
  },
  {
    index: '03',
    title: 'Master-Trained Practitioners',
    text: 'Our resident therapists average fourteen years of clinical bodywork, traditional herbalism, and restorative breathwork experience.',
  },
  {
    index: '04',
    title: 'Quiet Living Architecture',
    text: 'Every pavilion integrates natural limestone, aged teak, and spring-fed water designed to lower pulse and invite presence.',
  },
];

export const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Arrive & Unwind',
    description: 'Step out of travel tempo onto warm stone walkways with chilled lemongrass infusion and scented linen towels.',
  },
  {
    step: '02',
    title: 'Personal Consultation',
    description: 'Sit quietly with our wellness director to tailor pressure, botanical oils, temperature, and rest intentions.',
  },
  {
    step: '03',
    title: 'Deep Immersion',
    description: 'Drift through unhurried bodywork, mineral thermal soaking, and sound resonance free of clocks or distraction.',
  },
  {
    step: '04',
    title: 'Gentle Integration',
    description: 'Return slowly over seasonal herbal tea and quiet garden contemplation, carrying the calm home with you.',
  },
];

export const TEAM = [
  {
    name: 'Dr. Ariani Kusuma',
    role: 'Founder & Wellness Director',
    specialty: 'Circadian Rest & Herbal Medicine',
    bio: 'Trained in both integrative medicine and traditional highland botanical lineages, Ariani designs every multi-day residency around nervous system equilibrium.',
    image: philosophyStone,
  },
  {
    name: 'Wayan Pratama',
    role: 'Head Bodywork Therapist',
    specialty: 'Myofascial & Meridian Restoration',
    bio: 'With eighteen years guiding athletes, travelers, and quiet seekers, Wayan blends deeply intuitive slow pressure with calm breathing cadence.',
    image: treatmentMassage,
  },
  {
    name: 'Sora Takahashi',
    role: 'Resident Yoga & Sound Guide',
    specialty: 'Pranayama & Bronze Bowl Acoustics',
    bio: 'Sora leads dawn movement and evening resonance in our bamboo shala, focusing on accessibility, softness, and effortless stillness.',
    image: yogaPavilion,
  },
  {
    name: 'Elena Moreau',
    role: 'Executive Botanical Chef',
    specialty: 'Seasonal Farm-to-Table Gastronomy',
    bio: 'Working directly with local highland growers, Elena composes anti-inflammatory tasting menus that nourish deeply without heaviness.',
    image: diningCuisine,
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'I arrived carrying a year of quiet exhaustion and left feeling as though someone had softly turned the volume down on the entire world.',
    author: 'Elena Lindqvist',
    origin: 'Stockholm, Sweden',
    stay: '5-Day Elemental Balance',
  },
  {
    quote:
      'Nothing at Serenity asks for your attention. The warm stone pool at dawn, wet cedar and eucalyptus, and unhurried kindness linger for months.',
    author: 'Julian Mercer',
    origin: 'London, United Kingdom',
    stay: 'Canopy Pool Villa',
  },
  {
    quote:
      'We have visited sanctuaries across Kyoto, Tuscany, and the Alps, yet Serenity holds a rare stillness that feels deeply honest and restorative.',
    author: 'Claire & Marcus Chen',
    origin: 'Singapore',
    stay: 'Sanctuary For Two',
  },
];

export const OFFERS = [
  {
    id: 'offer-autumn',
    tag: 'Seasonal Invitation',
    title: 'Three Nights Of Stillness',
    detail: 'Stay 3 nights in a Canopy Pool Villa and enjoy a complimentary Forest Thermal Immersion & private dawn yoga session.',
    price: '$2,950',
    per: 'per couple',
    featured: false,
  },
  {
    id: 'offer-couples',
    tag: 'Most Loved',
    title: 'Sanctuary For Two',
    detail: 'Five tranquil nights in the Lotus Water Pavilion with synchronized couples rituals, tea ceremony, and five-course garden dinner.',
    price: '$5,400',
    per: 'per couple',
    featured: true,
  },
  {
    id: 'offer-day',
    tag: 'First Visit',
    title: 'The Quiet Day Pass',
    detail: 'Full access to our thermal springs, steam sanctuary, 90-minute signature massage, and seasonal botanical lunch.',
    price: '$480',
    per: 'per guest',
    featured: false,
  },
];

export const JOURNAL_CATEGORIES = ['All', 'Stillness', 'Botanicals', 'Rituals', 'Nutrition'];

export const JOURNAL_POSTS = [
  {
    slug: 'art-of-unhurried-mornings',
    title: 'The Quiet Architecture Of Unhurried Mornings',
    category: 'Stillness',
    date: 'December 12, 2026',
    readTime: '5 Min Read',
    author: 'Dr. Ariani Kusuma',
    featured: true,
    image: heroSanctuary,
    alt: 'Mirror-still infinity pool overlooking misty emerald hills at golden sunrise',
    excerpt:
      'How delaying screens for sixty quiet minutes each dawn reshapes cortisol rhythms, digestion, and creative focus throughout the day.',
    content: [
      'Most days begin in reaction—an alarm slicing sleep short, blue light illuminating a list of obligations before our bare feet have even touched the floor. At Serenity, we designed every walkway, balcony, and soaking tub to invite one radical alternative: noticing morning before measuring it.',
      'Research on circadian neurobiology consistently reveals that natural early daylight entering the eyes within thirty minutes of waking sets an internal clock that governs evening melatonin release fourteen hours later. Warm mist rising off water, birdsong across bamboo, and gentle movement anchor the nervous system far more deeply than caffeine ever can.',
      'Start softly tomorrow. Pour warm water with a twist of fresh lime, open a window to actual outdoor air, and let five slow exhales take precedence over notifications. Stillness is rarely found in grand gestures—it lives quietly in the margins you protect.',
    ],
    quote: 'When the morning opens gently, the rest of the day rarely needs to rush.',
  },
  {
    slug: 'highland-botanicals-we-harvest',
    title: 'Five Highland Botanicals Behind Our Apothecary Oils',
    category: 'Botanicals',
    date: 'November 28, 2026',
    readTime: '4 Min Read',
    author: 'Wayan Pratama',
    featured: false,
    image: treatmentRitual,
    alt: 'Amber glass apothecary bottles, smooth basalt stones, and fresh orchid petals arranged on weathered teak',
    excerpt:
      'From wild vetiver root to freshly crushed kaffir lime, explore the native plants we cold-press each morning inside our spa kitchen.',
    content: [
      'Before our first guest steps into a treatment suite, our apothecary team spends ninety quiet minutes sorting fresh roots, blossoms, and leaves delivered from neighboring highland plots. Working without synthetic preservatives allows every oil to carry the subtle earthiness of that exact season.',
      'Vetiver anchors the pulse during deep bodywork; green eucalyptus opens the chest before thermal soaking; young turmeric calms warmth and brings quiet radiance to weary skin. Each ingredient enters our studio for a singular purpose rather than cosmetic scent alone.',
      'When you inhale warm sandalwood or jasmine oil during a massage, olfactory signals reach the limbic system faster than conscious thought—signaling the entire body that it is finally safe to soften.',
    ],
    quote: 'Pure botanicals never shout; they simply remind the body of familiar calm.',
  },
  {
    slug: 'why-contrast-water-restores-energy',
    title: 'Warm Stone, Cool Mist: The Gentle Science Of Contrast Bathing',
    category: 'Rituals',
    date: 'November 10, 2026',
    readTime: '6 Min Read',
    author: 'Dr. Ariani Kusuma',
    featured: false,
    image: treatmentHydro,
    alt: 'Steaming sunken limestone thermal pool surrounded by green tropical ferns in golden light',
    excerpt:
      'Alternating gentle warmth with cool spring cascades trains vascular resilience while easing accumulated travel stiffness.',
    content: [
      'Extreme ice plunges dominate wellness headlines, yet traditional bathhouse cultures across Bali, Japan, and Scandinavia have always prized balance over shock. Gentle warmth relaxes peripheral vessels and quietens guarded muscle fibers, while brief cool immersion invites clean circulation back toward the core.',
      'Inside our ravine thermal sanctuary, we keep the mineral basin at a cradling 39°C and follow it with soft bamboo rain rather than punishing cold. Guests step out feeling warmly buoyant and lucid rather than depleted.',
      'Two unhurried cycles—always ending on a calm ten-minute dry rest—offer one of the most reliable resets available after long flights or demanding seasons.',
    ],
    quote: 'Balance restores far more reliably than extremes ever could.',
  },
  {
    slug: 'eating-for-light-restorative-sleep',
    title: 'Seasonal Botanicals That Invite Deeper Evening Sleep',
    category: 'Nutrition',
    date: 'October 22, 2026',
    readTime: '5 Min Read',
    author: 'Elena Moreau',
    featured: false,
    image: diningCuisine,
    alt: 'Artfully plated organic botanical bowl featuring heirloom vegetables, avocado, and microgreens',
    excerpt:
      'Why lighter early suppers, warming digestive spices, and mineral-rich greens quiet the body long before bedtime.',
    content: [
      'Sleep rarely begins when your head meets the pillow—it starts quietly hours earlier on your dinner plate. Heavy, late meals pull circulation toward digestion when core temperature should be gently descending.',
      'In our kitchen, evening dishes lean gently toward warm broths steeped in young ginger and fennel, tender roasted roots, delicate herbs, and naturally calming chamomile or golden saffron infusions sweetened lightly with raw forest honey.',
      'Eating slowly beside soft candlelight with zero hurried conversation prepares both gut and nervous system for remarkably uninterrupted rest.',
    ],
    quote: 'Let dinner feel like an exhale—warm, nourishing, and effortlessly light.',
  },
  {
    slug: 'forest-bathing-beyond-hiking',
    title: 'Walking Without A Destination: Inside Our Bamboo Groves',
    category: 'Stillness',
    date: 'October 05, 2026',
    readTime: '4 Min Read',
    author: 'Sora Takahashi',
    featured: false,
    image: experienceNature,
    alt: 'Quiet mossy stone trail framed by sunlit towering bamboo stalks and ferns',
    excerpt:
      'Forest bathing asks nothing of your heart rate or step counter—only that you slow down enough to notice shade and wind.',
    content: [
      'Unlike hiking, where arrival at a summit defines success, forest bathing measures quality by how little ground you cover. In our bamboo groves, a half-kilometer walk may gently unfold over ninety peaceful minutes.',
      'Touching cool mossy basalt, listening to slender stalks sway high overhead, and inhaling natural phytoncides released by dense foliage have all been shown to lower systolic blood pressure and quiet ruminative stress.',
      'Leave the camera tucked away once. Let your eyes rest along layered shades of moss, sage, and olive green instead.',
    ],
    quote: 'Nature heals fastest when you stop asking it to entertain you.',
  },
  {
    slug: 'building-an-evening-tea-ritual',
    title: 'A Ten-Minute Evening Tea Ritual To Close The Day',
    category: 'Rituals',
    date: 'September 18, 2026',
    readTime: '3 Min Read',
    author: 'Elena Moreau',
    featured: false,
    image: experienceTea,
    alt: 'Minimalist stoneware teapot pouring golden chamomile tea beside a misty mountain lake',
    excerpt:
      'Steeping whole chamomile blossoms and crushed lemongrass creates a tactile evening boundary between effort and rest.',
    content: [
      'Ritual matters precisely because it gives the nervous system a predictable cue. Boiling filtered water, warming a stoneware vessel, watching dried blossoms unfurl, and holding a warm cup with both hands anchors attention cleanly into the present room.',
      'Our favorite evening blend combines whole Egyptian chamomile, thinly sliced fresh lemongrass stalk, and one thin ribbon of orange peel steeped gently for five minutes—never boiled.',
      'Sip slowly while dimming harsh overhead lights, allowing warmth and stillness to carry you naturally toward bed.',
    ],
    quote: 'Small evening thresholds make deep sleep feel natural again.',
  },
];

export const CONTACT_INFO = {
  address: 'Banjar Keliki, Ubud Highlands, Gianyar, Bali 80561',
  phone: '+62 361 555 0194',
  email: 'concierge@serenitysanctuary.com',
  hours: [
    { label: 'Spa & Thermal Springs', value: '07:00 – 21:00 Daily' },
    { label: 'Bamboo Yoga Shala', value: '06:00 – 19:30 Daily' },
    { label: 'Botanical Dining', value: '07:00 – 22:00 Daily' },
  ],
  coordinates: '8.5069° S, 115.2625° E',
};
