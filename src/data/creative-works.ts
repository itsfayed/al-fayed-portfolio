import type { CreativeWork, StrategicOutcomeRow } from "@/types/portfolio";

export const CREATIVE_WORKS: CreativeWork[] = [
  {
    slug: "shifts-editorial-launch",
    category: "shifts",
    categoryLabel: "Brand Launch",
    client: "SHIFTS+ · WW'26",
    title: "The Debut Winter Edit — Lookbook",
    summary:
      "Editorial campaign key visual launching the SHIFTS+ Half-Zip Heavy Fleece silhouette.",
    mediaType: "image",
    orientation: "vertical",
    durationLabel: "Lookbook",
    cardLayout: "tall",
    thumbSrc: "/projects/shifts/editorial_launch.jpg",
    imageSrc: "/projects/shifts/editorial_launch.jpg",
    width: 1120,
    height: 1400,
    tags: ["Brand Direction", "Lookbook", "Streetwear Launch"],
    brief: {
      objective:
        "Establish SHIFTS+ Winter '26 with distinct editorial authority for its debut outerwear drop in Dhaka.",
      strategicThinking:
        "Led with atmospheric studio portraiture and clean architectural typography rather than crowded discount messaging.",
      contribution:
        "Art direction, studio lighting concept, typography system, and hero campaign poster layout.",
      deliverables: "Debut Winter Edit Poster, Social Drop Assets & Brand Visual Grammar.",
      outcome:
        "Anchored the flagship Winter '26 brand rollout across social launch channels.",
    },
  },
  {
    slug: "shifts-4piece-palette",
    category: "shifts",
    categoryLabel: "Product Palette",
    client: "SHIFTS+ · WW'26",
    title: "WW'26 Complete 4-Piece Palette",
    summary:
      "Front-and-back architectural line sheet unifying four winter garment silhouettes.",
    mediaType: "image",
    orientation: "vertical",
    durationLabel: "Line Sheet",
    cardLayout: "tall",
    thumbSrc: "/projects/shifts/palette_4piece_sheet.jpg",
    imageSrc: "/projects/shifts/palette_4piece_sheet.jpg",
    width: 1120,
    height: 1400,
    tags: ["Collection Architecture", "Catalog Design", "Front & Back"],
    brief: {
      objective:
        "Present the entire four-piece Winter '26 capsule inside a single, scannable collection overview.",
      strategicThinking:
        "Paired color-coordinated front and back views on a neutral studio canvas so buyers compare silhouettes effortlessly.",
      contribution:
        "Collection grid direction, garment layout pacing, and technical specification labeling.",
      deliverables: "4-Piece Complete Palette Sheet & Launch Carousel Asset.",
      outcome:
        "Served as the primary collection index for buyer previews and social drop announcements.",
    },
  },
  {
    slug: "shifts-moody-hoodie",
    category: "shifts",
    categoryLabel: "Campaign Poster",
    client: "SHIFTS+ · Drop 01",
    title: "Heavyweight Essential Hoodie",
    summary:
      "Atmospheric portrait campaign highlighting mocha fleece drape and heavyweight construction.",
    mediaType: "image",
    orientation: "vertical",
    durationLabel: "Editorial",
    cardLayout: "tall",
    thumbSrc: "/projects/shifts/moody_hoodie.jpg",
    imageSrc: "/projects/shifts/moody_hoodie.jpg",
    width: 1120,
    height: 1400,
    tags: ["Editorial Photography", "Drop 01", "Campaign Poster"],
    brief: {
      objective:
        "Communicate garment weight, hood structure, and tonal warmth for Piece #04 in Drop 01.",
      strategicThinking:
        "Used close editorial framing and minimal corner metadata to let fabric texture carry the visual weight.",
      contribution:
        "Creative direction, typography placement, and campaign poster finishing.",
      deliverables: "Drop 01 Essential Hoodie Campaign Poster.",
      outcome:
        "Defined the tonal campaign identity for the Mocha Essential release.",
    },
  },
  {
    slug: "shifts-olive-piping",
    category: "shifts",
    categoryLabel: "Product Spec",
    client: "SHIFTS+ · Piece #03",
    title: "Contrast Piping Hoodie — Front & Back",
    summary:
      "Dark-slate product poster showcasing white seam piping and crossover hood construction.",
    mediaType: "image",
    orientation: "vertical",
    durationLabel: "Spec Sheet",
    cardLayout: "tall",
    thumbSrc: "/projects/shifts/olive_hoodie_poster.jpg",
    imageSrc: "/projects/shifts/olive_hoodie_poster.jpg",
    width: 1120,
    height: 1400,
    tags: ["Spec Sheet", "Product Visual", "Dark Backdrop"],
    brief: {
      objective:
        "Highlight the contrast white seam piping and deep olive tone across both front and back views.",
      strategicThinking:
        "Switched to a dark slate background specifically for this piece to sharpen the white piping silhouette.",
      contribution:
        "Dual-angle product staging, background contrast pairing, and technical callout copy.",
      deliverables: "Piece #03 Front & Back Product Spec Poster.",
      outcome:
        "Delivered clear garment detail presentation for product launch feeds.",
    },
  },
  {
    slug: "shifts-quarterzip",
    category: "shifts",
    categoryLabel: "Product Spec",
    client: "SHIFTS+ · Piece #02",
    title: "Half-Zip Heavy Fleece — Front & Back",
    summary:
      "Jet-black funnel-neck fleece poster emphasizing exposed silver hardware and structured fit.",
    mediaType: "image",
    orientation: "vertical",
    durationLabel: "Spec Sheet",
    cardLayout: "tall",
    thumbSrc: "/projects/shifts/quarterzip_poster.jpg",
    imageSrc: "/projects/shifts/quarterzip_poster.jpg",
    width: 1120,
    height: 1400,
    tags: ["Product Spec", "Hardware Detail", "WW'26"],
    brief: {
      objective:
        "Showcase the funnel collar, exposed silver zipper hardware, and relaxed heavyweight cut.",
      strategicThinking:
        "Balanced deep jet-black fabric against a soft studio grey gradient to preserve collar and zipper definition.",
      contribution:
        "Product poster composition, callout hierarchy, and brand system consistency.",
      deliverables: "Piece #02 Front & Back Product Spec Poster.",
      outcome:
        "Completed the technical visual system for the flagship half-zip piece.",
    },
  },
  {
    slug: "shifts-colorblock-crew",
    category: "shifts",
    categoryLabel: "Product Spec",
    client: "SHIFTS+ · Piece #01",
    title: "Colorblock Knit Crewneck",
    summary:
      "Studio front-and-back edition highlighting diagonal charcoal weave and ribbed trim.",
    mediaType: "image",
    orientation: "vertical",
    durationLabel: "Spec Sheet",
    cardLayout: "tall",
    thumbSrc: "/projects/shifts/crewneck_poster.jpg",
    imageSrc: "/projects/shifts/crewneck_poster.jpg",
    width: 1120,
    height: 1400,
    tags: ["Knitwear", "Spec Poster", "Studio Layout"],
    brief: {
      objective:
        "Present the crisp white, charcoal, and black panel knitwear cleanly for digital merchandising.",
      strategicThinking:
        "Paired crisp studio lighting with architectural micro-labels detailing fabric weave and fit.",
      contribution:
        "Studio composition, typography layout, and brand spec sheet execution.",
      deliverables: "Piece #01 Colorblock Knit Crewneck Poster.",
      outcome:
        "Established the clean gallery standard across all four Winter '26 product posters.",
    },
  },
  {
    slug: "oakebase-erp",
    category: "films",
    categoryLabel: "SaaS Commercial",
    client: "Vector Dynamic · Oakebase",
    title: "Oakebase V3 — Multi-Business ERP",
    summary:
      "16:9 product commercial & motion UI walkthrough built for retail, pharmacy, and e-commerce founders.",
    mediaType: "video",
    orientation: "landscape",
    durationLabel: "02:22",
    cardLayout: "wide",
    thumbSrc: "/projects/thumbs/oakebase.jpg",
    videoSrc: "/projects/videos/oakebase.mp4",
    width: 1280,
    height: 720,
    tags: ["B2B SaaS", "Commercial Film", "Motion UI"],
    brief: {
      objective:
        "Position Oakebase V3 as a unified operating system for SME founders juggling offline stores and online orders.",
      strategicThinking:
        "Opened directly with the founder pain point—managing multiple disconnected outlets—before walking through 10 modular features.",
      contribution:
        "Creative direction, halftone character integration, Bengali kinetic typography, and commercial pacing.",
      deliverables: "2m 22s 16:9 Product Commercial & Motion Graphics Package.",
      outcome:
        "Delivered a clear, repeatable B2B sales film for demos and paid acquisition.",
    },
  },
  {
    slug: "smartschool-erp",
    category: "films",
    categoryLabel: "SaaS Commercial",
    client: "Vector Dynamic · SmartSchool",
    title: "SmartSchool — Live ERP Dashboard",
    summary:
      "Dark-mode SaaS UI motion transforming manual school paperwork into real-time institutional telemetry.",
    mediaType: "video",
    orientation: "landscape",
    durationLabel: "01:18",
    cardLayout: "wide",
    thumbSrc: "/projects/thumbs/smartschool.jpg",
    videoSrc: "/projects/videos/smartschool.mp4",
    width: 1280,
    height: 720,
    tags: ["EdTech SaaS", "UI Animation", "Product Explainer"],
    brief: {
      objective:
        "Demonstrate operational clarity to school principals overwhelmed by attendance, fee collection, and exam tracking.",
      strategicThinking:
        "Contrasted chaotic floating overdue documents against a calm dark-mode live telemetry dashboard.",
      contribution:
        "Visual storytelling, dashboard UI choreography, and product explainer editing.",
      deliverables: "78s Widescreen SaaS Product Film & UI Animation.",
      outcome:
        "Equipped the B2B sales funnel with a concise visual product walkthrough.",
    },
  },
  {
    slug: "gta6-dossier",
    category: "films",
    categoryLabel: "Video Essay",
    client: "MONK · Archival Dossier",
    title: "GTA VI: The $2B Illusion",
    summary:
      "Investigative visual essay and high-CTR thumbnail packaging dissecting behavioral AI patents.",
    mediaType: "video",
    orientation: "landscape",
    durationLabel: "02:20",
    cardLayout: "standard",
    thumbSrc: "/projects/thumbs/gta6.jpg",
    videoSrc: "/projects/videos/gta6.mp4",
    width: 1280,
    height: 720,
    tags: ["Editorial Essay", "Thumbnail Design", "Storytelling"],
    brief: {
      objective:
        "Capture high-intent tech and gaming audiences with an investigative documentary format.",
      strategicThinking:
        "Framed the story as a classified 'Archival Dossier' with high-contrast serif typography to stand out from noisy gaming thumbnails.",
      contribution:
        "Custom thumbnail key art, narrative pacing, sound design, and video editing.",
      deliverables: "2m 20s Video Essay & Branded Thumbnail System.",
      outcome:
        "Set the signature editorial look for the MONK Archival Dossier series.",
    },
  },
  {
    slug: "mandela-live-test",
    category: "films",
    categoryLabel: "Documentary",
    client: "MONK · Cognitive Series",
    title: "The Mandela Effect: Live Test",
    summary:
      "Interactive 6-minute documentary engineered around live viewer memory tests.",
    mediaType: "video",
    orientation: "landscape",
    durationLabel: "05:57",
    cardLayout: "standard",
    thumbSrc: "/projects/thumbs/mandela.jpg",
    videoSrc: "/projects/videos/mandela.mp4",
    width: 1280,
    height: 720,
    tags: ["Long-Form Retention", "Interactive Format", "Key Art"],
    brief: {
      objective:
        "Hold viewer attention across a 6-minute documentary by turning passive watching into a live memory test.",
      strategicThinking:
        "Structured the pacing around interactive viewer prompts paired with minimalist luxury editorial title cards.",
      contribution:
        "Long-form retention editing, archival scan HUD overlays, and custom thumbnail design.",
      deliverables: "5m 57s Documentary Film & Thumbnail Packaging.",
      outcome:
        "Demonstrated sustained long-form audience retention and interactive narrative design.",
    },
  },
  {
    slug: "the-raise-trap",
    category: "films",
    categoryLabel: "Video Essay",
    client: "MONK · Behavioral Finance",
    title: "The Raise Trap",
    summary:
      "Atmospheric visual essay examining salary psychology and lifestyle inflation.",
    mediaType: "video",
    orientation: "landscape",
    durationLabel: "01:57",
    cardLayout: "standard",
    thumbSrc: "/projects/thumbs/raise_trap.jpg",
    videoSrc: "/projects/videos/raise_trap.mp4",
    width: 1280,
    height: 720,
    tags: ["Behavioral Finance", "Cinematography", "Title Design"],
    brief: {
      objective:
        "Translate personal finance and lifestyle inflation concepts into a compelling cinematic visual essay.",
      strategicThinking:
        "Bridged finance intuition with moody urban pacing and stark title framing.",
      contribution:
        "Creative direction, branded title card system, narrative pacing, and audio mixing.",
      deliverables: "1m 57s Widescreen Visual Essay & Title Card.",
      outcome:
        "Connected quantitative personal finance thinking with editorial visual craft.",
    },
  },
  {
    slug: "study-abroad-reel",
    category: "reels",
    categoryLabel: "9:16 Reel",
    client: "NextGen Voice",
    title: "Mountain of Paperwork — IELTS Reel",
    summary:
      "Hook-driven 9:16 performance ad turning student documentation anxiety into consultation leads.",
    mediaType: "video",
    orientation: "vertical",
    durationLabel: "01:10",
    cardLayout: "tall",
    thumbSrc: "/projects/thumbs/study_abroad_reel.jpg",
    videoSrc: "/projects/videos/study_abroad.mp4",
    width: 720,
    height: 1280,
    tags: ["9:16 Paid Ad", "3s Visual Hook", "Lead Generation"],
    brief: {
      objective:
        "Drive 1:1 study-abroad counseling inquiries from students overwhelmed by IELTS and visa paperwork.",
      strategicThinking:
        "Opened with a tactile 3-second paper-stack animation addressing IELTS score anxiety before presenting the guided solution.",
      contribution:
        "Direct-response hook scripting, motion typography, and 9:16 vertical editing.",
      deliverables: "70s Vertical Performance Reel (1080×1920).",
      outcome:
        "Built a high-clarity acquisition creative tailored for mobile social feeds.",
    },
  },
  {
    slug: "axis-of-malice",
    category: "reels",
    categoryLabel: "9:16 Reel",
    client: "The Monk Thinks",
    title: "The Axis of Malice — Briefing",
    summary:
      "Economist-inspired vertical data journalism featuring tactical HUD map overlays.",
    mediaType: "video",
    orientation: "vertical",
    durationLabel: "01:15",
    cardLayout: "tall",
    thumbSrc: "/projects/thumbs/axis_malice.jpg",
    videoSrc: "/projects/videos/axis_malice.mp4",
    width: 720,
    height: 1280,
    tags: ["Data Journalism", "HUD Motion", "9:16 Format"],
    brief: {
      objective:
        "Adapt long-form geopolitical analysis into a crisp, authoritative 75-second vertical briefing.",
      strategicThinking:
        "Used tactical intelligence-brief HUD framing and high-contrast red accents to keep visual authority in portrait view.",
      contribution:
        "HUD graphics package, kinetic captioning, and fast-paced vertical editing.",
      deliverables: "75s Vertical Intelligence Briefing Reel.",
      outcome:
        "Translated complex editorial analysis into mobile-native motion journalism.",
    },
  },
  {
    slug: "the-silence-odesa",
    category: "reels",
    categoryLabel: "9:16 Reel",
    client: "MONK Originals",
    title: "The Silence — 05:42 AM Narrative",
    summary:
      "Micro-documentary blending diegetic breaking-news UI compositing with acoustic tension.",
    mediaType: "video",
    orientation: "vertical",
    durationLabel: "01:45",
    cardLayout: "tall",
    thumbSrc: "/projects/thumbs/the_silence.jpg",
    videoSrc: "/projects/videos/the_silence.mp4",
    width: 720,
    height: 1280,
    tags: ["UI Compositing", "Sound Design", "Micro-Doc"],
    brief: {
      objective:
        "Create immediate emotional immersion in the opening seconds of a vertical micro-documentary.",
      strategicThinking:
        "Contrasted stark 05:42 AM breaking-news notification UI directly over quiet macro cinematography.",
      contribution:
        "Diegetic UI compositing, soundscape design, subtitle pacing, and editing.",
      deliverables: "1m 45s Vertical Narrative Reel.",
      outcome:
        "Demonstrated atmospheric sound and visual pacing within a short-form container.",
    },
  },
  {
    slug: "alarm-in-your-heart",
    category: "reels",
    categoryLabel: "9:16 Reel",
    client: "MONK Originals",
    title: "The Alarm in Your Heart",
    summary:
      "60-second psychological reel pairing editorial line art with crimson neural motion.",
    mediaType: "video",
    orientation: "vertical",
    durationLabel: "01:00",
    cardLayout: "tall",
    thumbSrc: "/projects/thumbs/alarm_heart.jpg",
    videoSrc: "/projects/videos/alarm_heart.mp4",
    width: 720,
    height: 1280,
    tags: ["Art Direction", "60s Reel", "Editorial Motion"],
    brief: {
      objective:
        "Produce a highly shareable 60-second vertical story engineered for saves and replays.",
      strategicThinking:
        "Paired intricate dark slate illustration with vivid crimson motion accents and classic serif hook lines.",
      contribution:
        "Visual direction, motion pacing, and seamless loop editing.",
      deliverables: "60s Vertical Motion Piece.",
      outcome:
        "Showcased distinctive editorial illustration in a high-retention short format.",
    },
  },
  {
    slug: "poster-norway-oslo",
    category: "posters",
    categoryLabel: "Ad Creative",
    client: "NextGen Voice · Norway",
    title: "Study in Norway — Univ. of Oslo",
    summary:
      "Bento-grid conversion poster highlighting #1 Norway rank, #86 ARWU, and IELTS 6.5.",
    mediaType: "image",
    orientation: "vertical",
    durationLabel: "Poster",
    cardLayout: "tall",
    thumbSrc: "/projects/posters/norway_oslo.jpg",
    imageSrc: "/projects/posters/norway_oslo.jpg",
    width: 1080,
    height: 1350,
    tags: ["Bento Hierarchy", "Paid Social", "Lead-Gen Ad"],
    brief: {
      objective:
        "Convert graduate applicants by making university rankings and eligibility criteria scannable in seconds.",
      strategicThinking:
        "Structured key admission proof points (#1 in Norway, #86 ARWU, 6.5 IELTS, 40+ English programs) into modular Bento cards.",
      contribution:
        "Information architecture, Nordic visual layering, and direct-response hotline footer.",
      deliverables: "4:5 Meta/Instagram Paid Ad Poster.",
      outcome:
        "Delivered clear information hierarchy designed for consultation bookings.",
    },
  },
  {
    slug: "poster-study-abroad-gateway",
    category: "posters",
    categoryLabel: "Ad Creative",
    client: "NextGen Voice · Global",
    title: "Study Abroad — Multi-Country Key Visual",
    summary:
      "Architectural collage uniting UK, Australia & Norway around a 1:1 counseling CTA.",
    mediaType: "image",
    orientation: "vertical",
    durationLabel: "Poster",
    cardLayout: "tall",
    thumbSrc: "/projects/posters/study_abroad_collage.jpg",
    imageSrc: "/projects/posters/study_abroad_collage.jpg",
    width: 1080,
    height: 1350,
    tags: ["Key Visual", "Brand Campaign", "Multi-Market"],
    brief: {
      objective:
        "Position NextGen Voice as a premier multi-destination education consultancy in Banani, Dhaka.",
      strategicThinking:
        "Framed three flagship destinations inside a clean orbital collage converging directly onto the consultation button.",
      contribution:
        "Master campaign visual layout, typography pairing, and conversion CTA framing.",
      deliverables: "Flagship Multi-Country Campaign Poster.",
      outcome:
        "Unified three key international markets inside one cohesive brand visual.",
    },
  },
  {
    slug: "poster-study-uk-oxford",
    category: "posters",
    categoryLabel: "Ad Creative",
    client: "NextGen Voice · UK",
    title: "Study in UK — Oxford Campaign",
    summary:
      "High-contrast royal blue performance ad engineered to capture UK university intake leads.",
    mediaType: "image",
    orientation: "vertical",
    durationLabel: "Poster",
    cardLayout: "tall",
    thumbSrc: "/projects/posters/study_uk_oxford.jpg",
    imageSrc: "/projects/posters/study_uk_oxford.jpg",
    width: 1080,
    height: 1350,
    tags: ["Paid Social", "Scroll-Stopper", "UK Intake"],
    brief: {
      objective:
        "Drive immediate hotline calls and consultation bookings during peak UK intake windows.",
      strategicThinking:
        "Used an S-curve split contrasting warm historic Oxford stonework against crisp royal blue and high-visibility CTAs.",
      contribution:
        "Paid social ad composition, typographic contrast, and hotline CTA design.",
      deliverables: "High-Resolution UK Intake Ad Poster.",
      outcome:
        "Created an authoritative feed-stopping visual for UK study inquiries.",
    },
  },
];

export const FEATURED_STRATEGIC_OUTCOMES: StrategicOutcomeRow[] = [
  {
    index: "# 001",
    workSlug: "shifts-editorial-launch",
    title: "SHIFTS+ WW’26",
    subtitle: "Apparel Launch Campaign & 4-Piece Product Palette",
    previewSrc: "/projects/shifts/editorial_launch.jpg",
    ctaLabel: "Explore Case →",
  },
  {
    index: "# 002",
    workSlug: "oakebase-erp",
    title: "Oakebase V3",
    subtitle: "Omnichannel B2B SaaS Commercial & Motion UI",
    previewSrc: "/projects/thumbs/oakebase.jpg",
    ctaLabel: "Watch Film →",
  },
  {
    index: "# 003",
    workSlug: "gta6-dossier",
    title: "MONK Dossiers",
    subtitle: "Investigative Video Essays & High-CTR Key Art",
    previewSrc: "/projects/thumbs/gta6.jpg",
    ctaLabel: "Watch Essay →",
  },
  {
    index: "# 004",
    workSlug: "poster-norway-oslo",
    title: "NextGen Voice",
    subtitle: "Global Study Abroad Paid Ads & 9:16 Reels",
    previewSrc: "/projects/posters/norway_oslo.jpg",
    ctaLabel: "Explore Case →",
  },
  {
    index: "# 005",
    workSlug: "smartschool-erp",
    title: "SmartSchool ERP",
    subtitle: "Institutional Dashboard Product Film",
    previewSrc: "/projects/thumbs/smartschool.jpg",
    ctaLabel: "Watch Film →",
  },
];

export const SHIFTS_SPOTLIGHT_SLUGS = [
  "shifts-editorial-launch",
  "shifts-4piece-palette",
  "shifts-moody-hoodie",
  "shifts-olive-piping",
] as const;
