/* ------------------------------------------------------------------
   CONTENT CONFIG — interactive HTML presentation proposal.
   No prices on the site: clients build a quote REQUEST (slide count,
   design level, features) and send it with their deck and a reference.
   Price and delivery date are quoted after reviewing the deck.
   ------------------------------------------------------------------ */
window.SITE = {
  provider: { name: 'Gipre Naparan', email: '', phone: '' }, // fill email/phone before publishing
  validDays: 30,
  freeDays: 60,          // free adjustments after delivery
  hourly: 35,            // rate for changes after the free period (same as website work)
  slides: { min: 5, max: 100, def: 20 },
  // design complexity from the features picked (sum of item weights "w")
  complexity: [ { max: 5, name: 'Simple' }, { max: 14, name: 'Medium' }, { max: 999, name: 'High' } ]
};

/* perSlide: applies to every slide (follows the slider)
   slider:   the slide count itself (set with the slider, hidden from the item list)
   w:        how much the item adds to design complexity (per unit for qty items) */
window.CATALOG = [
  { cat: 'Slides & design', items: [
    { id: 'slides',  name: 'Slide redesign + build',                  unit: 'slide', slider: true, w: 0, info: 'Each slide redesigned in a clean, modern style and built as an HTML slide. Your wording stays as you wrote it.' },
    { id: 'layout',  name: 'Custom layout for every slide',           perSlide: true, w: 2, info: 'No repeated template: each slide gets a layout made for its own content.' },
    { id: 'brand',   name: 'Your branding (logo, colors, fonts)',     w: 1, info: 'Your logo, colors and fonts applied the same way on every slide.' },
    { id: 'icons',   name: 'Icon set to match your brand',            w: 1, info: 'One consistent icon style across the deck instead of mixed clip-art.' },
    { id: 'edit',    name: 'Edit mode: change text and fonts yourself', always: true, w: 0, info: 'Press E, click any text and type. Change font, size and weight, then save a new copy. No coding needed.' }
  ]},
  { cat: 'Motion & interaction', items: [
    { id: 'trans',   name: 'Smooth slide transitions + motion',       w: 1, info: 'Slides glide in with layered motion instead of hard cuts.' },
    { id: 'builds',  name: 'Items that build on click',                perSlide: true, w: 1, info: 'Bullets, images and boxes appear one by one as you click, so the room follows you.' },
    { id: 'charts',  name: 'Animated chart or flow',                   unit: 'chart', qty: true, w: 1, info: 'A chart, timeline or process that draws itself on the slide.' },
    { id: 'hover',   name: 'Interactive cards + hover effects',        w: 2, info: 'Cards that tilt, flip or open when you point at them during a talk.' },
    { id: 'bg3d',    name: '3D and animated backgrounds',              w: 3, info: 'A subtle moving or 3D background that matches your brand.' }
  ]},
  { cat: 'Video & media', items: [
    { id: 'video',   name: 'Embedded video with player controls',      unit: 'video', qty: true, w: 0.5, info: 'Your MP4 plays on the slide with play/pause, sound and full screen. Packed into the file so it works offline.' },
    { id: 'qr',      name: 'QR code or link button',                   unit: 'code', qty: true, w: 0.25, info: 'A QR code or button that opens your page, form or booking link.' },
    { id: 'teaser',  name: 'Animated intro / teaser slide',            w: 2, info: 'A short animated opening that plays before your first slide.' }
  ]},
  { cat: 'Presenter tools', items: [
    { id: 'tools',   name: 'Presenter tools (clicker, overview, jump)', w: 1, info: 'Works with a clicker, shows a slide overview and lets you jump to any slide.' },
    { id: 'pointer', name: 'Laser pointer, spotlight, pen + blackout', w: 0.5, info: 'Point, highlight, draw on a slide or black out the screen while you talk.' },
    { id: 'notes',   name: 'Speaker notes set up per slide',           perSlide: true, w: 0.5, info: 'Your notes on a second screen while the audience sees only the slides.' }
  ]},
  { cat: 'Delivery & files', items: [
    { id: 'offline', name: 'One offline HTML file',                    always: true, w: 0, info: 'Fonts, images and videos packed inside one file. Email it, copy it to a USB stick, present without internet.' },
    { id: 'preview', name: 'Hosted preview link',                      w: 0, info: 'A private link to check the deck on any device before you present.' },
    { id: 'pdfx',    name: 'PDF copy of the deck',                     w: 0.5, info: 'A static PDF version for printing or sending as a handout.' },
    { id: 'pptx',    name: 'Matching redesigned PowerPoint',           w: 2, info: 'Your deck rebuilt in PowerPoint with the same new design, for anyone who must have a .pptx.' },
    { id: 'rev',     name: 'Extra revision round',                     unit: 'round', qty: true, w: 0, info: 'One more round of changes at delivery.' }
  ]}
];

window.OPTIONS = [
  { id: 'speed', label: 'Delivery speed', choices: [
    { id: 'standard', name: 'Standard timeline', tag: 'Recommended', note: 'Set in your quote, based on your slide count and design complexity.' },
    { id: 'rush',     name: 'Rush delivery',     rush: true, note: 'Faster, if the schedule allows. A rush fee is added to your quote.' }
  ]},
  { id: 'format', label: 'How you get it', choices: [
    { id: 'file',   name: 'The offline file',           tag: 'Recommended', note: 'One HTML file in your inbox. Open it in Chrome or Edge and present.' },
    { id: 'upload', name: 'File + placed on your site', note: 'Uploaded to your website, GoHighLevel or Drive so you can share a link.' },
    { id: 'link',   name: 'File + online link I host',  note: 'A private web link kept online for you. Hosting is quoted with your deck.' }
  ]},
  { id: 'upkeep', label: 'After the 60 free days', choices: [
    { id: 'self',    name: 'You edit it yourself', note: 'Edit mode lets you change text and fonts any time.' },
    { id: 'request', name: 'Send me changes',      tag: 'Most chosen', note: '$35 an hour, quoted first, minimum 30 minutes. Same rate as my website work.' }
  ]}
];

/* design levels (no prices, no slide limits: the slider sets the slide count) */
const ESSENTIALS   = { brand: 1, trans: 1 };
const PROFESSIONAL = { layout: 1, brand: 1, icons: 1, trans: 1, builds: 1, charts: 3, video: 2, qr: 2, tools: 1, pointer: 1, preview: 1 };
const PREMIUM      = Object.assign({}, PROFESSIONAL, { charts: 5, video: 3, hover: 1, bg3d: 1, teaser: 1, notes: 1, pptx: 1 });

window.PACKAGES = [
  { id: 'essentials',   name: 'Essentials',   sub: 'Clean and simple',    best: 'Updates, short pitches, internal decks', sel: ESSENTIALS, rounds: 1,
    bullets: ['Your branding on every slide', 'Smooth transitions and motion', 'Editable text and typography', 'One offline HTML file', '1 revision round'] },
  { id: 'professional', name: 'Professional', sub: 'Custom and animated', best: 'Sales, pitch and client decks',          sel: PROFESSIONAL, rounds: 2, featured: true,
    bullets: ['Everything in Essentials', 'Custom layout for each slide', 'Animated charts, click builds', 'Embedded video + QR codes', 'Presenter tools + preview link'] },
  { id: 'premium',      name: 'Premium',      sub: 'Stage-ready',         best: 'Conferences, launches, big rooms',       sel: PREMIUM, rounds: 3,
    bullets: ['Everything in Professional', '3D and animated backgrounds', 'Interactive cards + teaser intro', 'Speaker notes on every slide', 'Matching redesigned PowerPoint'] }
];
