/*
 * B & Ashish Trading: shared code used by the website (index.html) and the admin panel (admin.html).
 * You do not need to edit this file. Edit config.js instead.
 */
(function () {
  'use strict';

  /* ---------- Icons (24x24 line icons) ---------- */
  const ICONS = {
    all: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
    offers: '<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.5 1.5 0 0 1 0 2.1l-6.6 6.6a1.5 1.5 0 0 1-2.1 0z"/><circle cx="8" cy="8" r="1.5"/>',
    water: '<path d="M12 3s-6.5 7-6.5 11.5a6.5 6.5 0 0 0 13 0C18.5 10 12 3 12 3z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
    hood: '<path d="M9.5 3h5v6h-5z"/><path d="M8 9h8l5 6H3z"/><path d="M8 18c0 1 .8 1.6.8 2.6M12 18c0 1 .8 1.6.8 2.6M16 18c0 1 .8 1.6.8 2.6"/>',
    stove: '<path d="M12 3c3 3.2 4.5 5.4 4.5 8a4.5 4.5 0 0 1-9 0c0-1.7.9-3.2 2.2-4.5.3 1.4 1 2.3 2 2.7C11.4 7.4 11.6 5.2 12 3z"/><path d="M4 20h16M8 17v3M16 17v3"/>',
    geyser: '<rect x="6" y="2.5" width="12" height="16" rx="5"/><path d="M10 18.5v3M14 18.5v3M12 7v4.5"/><circle cx="12" cy="13.5" r="1.7"/>',
    heater: '<rect x="3" y="3" width="18" height="6.5" rx="3.25"/><path d="M5 20.5 7.5 12h13L18 20.5z"/><path d="M11 12l-2.3 8.5M15 12l-2.3 8.5M7 9.5V12M17 9.5V12"/>',
    solar: '<path d="M5 3.5h14l2 10.5H3z"/><path d="M4 8.8h16M9.7 3.5 9 14M14.3 3.5 15 14"/><path d="M12 14v6M8 20.5h8"/>',
    kitchen: '<path d="M9.5 2.5h5V8l5.5 4.5H4L9.5 8z"/><rect x="3.5" y="15" width="17" height="6" rx="1.8"/><path d="M8 18h.01M12 18h.01M16 18h.01"/>',
    ac: '<rect x="2.5" y="4.5" width="19" height="9.5" rx="2.5"/><path d="M6 10.5h12"/><path d="M8 17c0 1.2-1 1.8-1 3M12 17c0 1.2-1 1.8-1 3M16 17c0 1.2-1 1.8-1 3"/>',
    washer: '<rect x="4" y="2.5" width="16" height="19" rx="3"/><circle cx="12" cy="13.5" r="4.5"/><path d="M7.5 6h.01M10.5 6h.01M10 14.5c1 .8 3 .8 4 0"/>',
    heatpump: '<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><circle cx="10" cy="12" r="4.2"/><path d="M10 9.5c1.5.5 1.5 2.5 0 2.5s-1.5 2 0 2.5M17.5 8.5h1.5M17.5 12h1.5M17.5 15.5h1.5"/>',
    induction: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="12" cy="11.5" r="4.5"/><circle cx="12" cy="11.5" r="1.8"/><path d="M8.5 17.5h7"/>',
    fryer: '<path d="M7 3.5h10a3 3 0 0 1 3 3V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19V6.5a3 3 0 0 1 3-3z"/><path d="M4 12h16M9.5 15.8h5"/><circle cx="12" cy="7.8" r="1.5"/>',
    battery: '<rect x="2.5" y="7" width="17" height="10" rx="2.5"/><path d="M21.5 10.5v3M11.8 9 9.6 12.2h3.2L10.8 15"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    appliances: '<rect x="5.5" y="2.5" width="13" height="19" rx="2.5"/><path d="M5.5 10h13M9 6v1.5M9 13v3"/>',
    tv: '<rect x="2.5" y="4" width="19" height="13" rx="2.5"/><path d="M8 21h8M12 17v4"/>',
    fan: '<circle cx="12" cy="12" r="1.8"/><path d="M12 10.2c-.5-3.5.5-6.7 3-6.7 2.2 0 2.4 3-.3 5.2M13.8 12c3.5-.5 6.7.5 6.7 3 0 2.2-3 2.4-5.2-.3M12 13.8c.5 3.5-.5 6.7-3 6.7-2.2 0-2.4-3 .3-5.2M10.2 12c-3.5.5-6.7-.5-6.7-3 0-2.2 3-2.4 5.2.3"/>',
    bolt: '<path d="M13 2.5 4.5 13.5H12l-1 8 8.5-11H12z"/>',
    home: '<path d="M3.5 10.5 12 4l8.5 6.5V20h-17z"/><path d="M9.5 20v-6h5v6"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
    box: '<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/>'
  };
  const ICON_LABELS = {
    water: 'Water purifier', hood: 'Kitchen chimney', stove: 'Gas stove', geyser: 'Geyser / water heater',
    heater: 'Solar water heater', solar: 'Solar panel', kitchen: 'Modular kitchen', ac: 'Air conditioner',
    washer: 'Washing machine', heatpump: 'Heat pump', induction: 'Induction cooktop', fryer: 'Air fryer',
    battery: 'Inverter / battery', bulb: 'Light / solar light', appliances: 'Fridge / appliance', tv: 'TV / screen',
    fan: 'Fan', bolt: 'Electrical', home: 'Home', tool: 'Service / tools', box: 'Other', offers: 'Offer tag'
  };

  function icon(k, s, w) {
    s = s || 24; w = w || 1.7;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + w +
      '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[k] || ICONS.box) + '</svg>';
  }

  /* ---------- Helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function bool(v, def) {
    if (v === '' || v == null) return !!def;
    if (v === true || v === 1) return true;
    const s = String(v).trim().toUpperCase();
    return s === 'TRUE' || s === 'YES' || s === '1';
  }
  function num(v) {
    if (typeof v === 'number') return isFinite(v) ? v : 0;
    const n = parseFloat(String(v == null ? '' : v).replace(/[^0-9.\-]/g, ''));
    return isFinite(n) ? n : 0;
  }
  function clampDiscount(v) { return Math.min(90, Math.max(0, Math.round(num(v) * 10) / 10)); }
  function fmt(n) { return 'Rs. ' + Math.round(num(n)).toLocaleString('en-IN'); }
  function finalPrice(p) { return Math.round(num(p.price) * (1 - clampDiscount(p.discount) / 100)); }
  // Full international number, so "Call" works from any phone: 9856024935 -> +9779856024935, 061-582878 -> +97761582878
  function intlPhone(phone) {
    let d = String(phone || '').replace(/[^\d+]/g, '');
    if (/^9\d{9}$/.test(d)) d = '+977' + d;
    else if (/^0\d{7,9}$/.test(d)) d = '+977' + d.slice(1);
    return d;
  }
  function telHref(phone) { return 'tel:' + intlPhone(phone); }
  function waHref(n, text) {
    return 'https://wa.me/' + String(n || '').replace(/\D/g, '') + (text ? '?text=' + encodeURIComponent(text) : '');
  }
  function str(v) { return v == null ? '' : String(v).trim(); }
  function parseDate(v) {
    v = str(v);
    if (!v) return null;
    const d = /^\d{4}-\d{2}-\d{2}$/.test(v) ? new Date(v + 'T23:59:59+05:45') : new Date(v);
    return isNaN(d) ? null : d;
  }
  function safeUrl(u) {
    u = str(u);
    return /^https?:\/\//i.test(u) ? u : '';
  }
  // "061-582878, 061-576034" -> ["061-582878", "061-576034"]
  function phones(v) {
    return str(v).split(/\s*(?:,|;|\/|\||\bor\b)\s*/i).map(str).filter(function (x) { return /\d{3,}/.test(x); });
  }
  // Text inside the round logo. Uses "Logo letters" from Store details, else the first letter of the name.
  function logoText(s) {
    const t = str(s && s.logo_text);
    if (t) return t.slice(0, 4);
    return (str(s && s.business_name).charAt(0) || 'B').toUpperCase();
  }
  /* Photo links. Accepts:
   *  - a file name uploaded to GitHub next to index.html, e.g. img-purifier.jpg
   *  - any https:// image link (Google Drive share links are converted automatically)
   * Anything else is ignored, so a typo never breaks the page. */
  function imgUrl(u) {
    u = str(u);
    if (!u) return '';
    const m = u.match(/^https:\/\/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=|thumbnail\?id=)([\w-]{20,})/i);
    if (m) return 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w1000';
    if (/^https:\/\/[^\s"'<>]+$/i.test(u)) return u;
    if (/^data:image\/(png|jpe?g|webp);base64,[a-z0-9+\/=]+$/i.test(u)) return u; // demo-mode uploads only
    if (/^[a-z0-9_][a-z0-9_\-.\/]*\.(jpe?g|png|webp|gif|avif)$/i.test(u) && u.indexOf('..') < 0) return u;
    return '';
  }

  /* ---------- Demo data (shown when Google Sheets is not connected) ---------- */
  const DEMO = {
    settings: {
      business_name: 'B & Ashish Trading',
      logo_text: 'B&A',
      tagline: 'Wholesaler in Nepal · Perfect brand, all products',
      owner_name: 'Mr. HR Bhattarai',
      owner_title: 'Managing Director',
      short_location: 'Newroad, Pokhara',
      landmark: 'In front of Giri Complex',
      address: 'Newroad, Pokhara, Nepal (in front of Giri Complex)',
      map_url: 'https://www.google.com/maps/search/?api=1&query=Giri+Complex+Newroad+Pokhara',
      phone_primary: '9856024935',
      phone_secondary: '061-582878, 061-576034',
      whatsapp: '9779856024935',
      email: 'ashish.trading19999@gmail.com',
      hours_week: 'Sunday – Friday: 10 AM – 7 PM',
      hours_sat: 'Saturday: 11 AM – 5 PM',
      years: '20',
      announcement: 'Winter offers on water purifiers, chimneys, geysers & solar water heaters',
      deals_title: 'Winter offers',
      sale_end: '2027-01-31',
      banner_title: 'Not sure which one to buy?',
      banner_highlight: 'Ask us. We help you choose.',
      banner_text: 'Tell us your family size, kitchen or water source. We suggest the right purifier, chimney, geyser or solar heater and give you a clear price.',
      trust2_title: 'Genuine brands',
      trust2_text: 'Perfect, Perfect Zone, Perfect Sun & more',
      trust3_title: 'Wholesale prices',
      trust3_text: 'Wholesaler in Nepal, fair pricing',
      trust4_title: 'Fitting & service',
      trust4_text: 'Installation help and after-sales support',
      footer_note: 'Prices are indicative and may change without notice. Please call to confirm.'
    },
    categories: [
      { id: 'water-purifiers', name: 'Water Purifiers', short: 'Purifiers', icon: 'water', order: 10, visible: true },
      { id: 'kitchen-chimneys', name: 'Kitchen Chimneys', short: 'Chimneys', icon: 'hood', order: 20, visible: true },
      { id: 'solar-water-heaters', name: 'Solar Water Heaters', short: 'Solar heaters', icon: 'heater', order: 30, visible: true },
      { id: 'gas-stoves', name: 'Gas Stoves & Hobs', short: 'Gas stoves', icon: 'stove', order: 40, visible: true },
      { id: 'geysers', name: 'Electric Geysers', short: 'Geysers', icon: 'geyser', order: 50, visible: true },
      { id: 'modular-kitchens', name: 'Modular Kitchens', short: 'Kitchens', icon: 'kitchen', order: 60, visible: true },
      { id: 'air-conditioners', name: 'Air Conditioners', short: 'AC', icon: 'ac', order: 70, visible: true },
      { id: 'washing-machines', name: 'Washing Machines', short: 'Washers', icon: 'washer', order: 80, visible: true },
      { id: 'heat-pumps', name: 'Heat Pumps', short: 'Heat pumps', icon: 'heatpump', order: 90, visible: true },
      { id: 'induction-cooktops', name: 'Induction Cooktops', short: 'Induction', icon: 'induction', order: 100, visible: true },
      { id: 'air-fryers', name: 'Air Fryers', short: 'Air fryers', icon: 'fryer', order: 110, visible: true },
      { id: 'inverters', name: 'Inverters & Batteries', short: 'Inverters', icon: 'battery', order: 120, visible: true },
      { id: 'solar-lights', name: 'Solar Lights', short: 'Solar lights', icon: 'bulb', order: 130, visible: true }
    ],
    products: [
      { id: 'p01', name: 'Perfect Zone RO Purifier · Black Copper', brand: 'Perfect Zone', category: 'water-purifiers',
        description: 'Glossy black and copper RO purifier with RO, UV, UF, alkaline, copper and zinc stages. Smart LED lights show power, purification and tank-full.',
        price: 35000, discount: 10, spec1: 'RO + UV + UF + ALK + Cu + Zn + TDS', spec2: 'Smart LED indicator panel', spec3: 'Wall-mount or counter-top',
        tag: 'Popular', image: 'img-perfect-zone-black.jpg', price_from: false, featured: true, visible: true, order: 10 },
      { id: 'p02', name: 'Perfect Zone RO Purifier · White Chrome', brand: 'Perfect Zone', category: 'water-purifiers',
        description: 'White RO purifier with a mirror-chrome front. Multi-stage RO, UV and UF with alkaline, copper and zinc for safe, tasty water.',
        price: 35000, discount: 0, spec1: 'RO + UV + UF + ALK + Cu + Zn + TDS', spec2: 'Smart LED indicator panel', spec3: 'Mirror-chrome front',
        tag: '', image: 'img-perfect-zone-chrome.jpg', price_from: false, featured: false, visible: true, order: 20 },
      { id: 'p03', name: 'Perfect Zone RO Purifier · German Technology', brand: 'Perfect Zone', category: 'water-purifiers',
        description: 'Clear-top RO purifier that lets you see the filters at work. RO membrane filtration with storage tank and water-level window.',
        price: 30000, discount: 0, spec1: 'RO membrane filtration', spec2: 'Clear top, filters on view', spec3: 'Water-level window',
        tag: '', image: 'img-perfect-zone-german.jpg', price_from: false, featured: false, visible: true, order: 30 },
      { id: 'p04', name: 'Perfect Zone Purifier · Transparent Blue', brand: 'Perfect Zone', category: 'water-purifiers',
        description: 'See-through blue body with every filter on view. RO purification with booster pump and a large storage tank.',
        price: 35000, discount: 0, spec1: 'Booster pump for low pressure', spec2: 'See-through blue body', spec3: 'Large storage tank',
        tag: '', image: 'img-perfect-zone-blue.jpg', price_from: false, featured: false, visible: true, order: 40 },
      { id: 'p05', name: 'Perfect Zone Multi-Stage RO System', brand: 'Perfect Zone', category: 'water-purifiers',
        description: 'Multi-stage reverse osmosis system with booster pump, RO membrane and mineral cartridges in a clear-top cabinet.',
        price: 35000, discount: 0, spec1: 'Multi-stage reverse osmosis', spec2: 'Booster pump included', spec3: 'Clear top, white cabinet',
        tag: '', image: 'img-perfect-zone-multistage.jpg', price_from: false, featured: false, visible: true, order: 50 },
      { id: 'p06', name: 'Perfect Zinc Copper Alkaline RO · White', brand: 'Perfect', category: 'water-purifiers',
        description: 'RO, UV, UF, TDS and copper purifier with Zinc-Copper-Alkaline technology. Save-water design with over 50% RO recovery.',
        price: 25000, discount: 0, spec1: 'RO + UV + UF + TDS + Copper', spec2: 'Save-water: over 50% recovery', spec3: 'Zinc, copper & alkaline',
        tag: '', image: 'img-perfect-ro-white.jpg', price_from: false, featured: false, visible: true, order: 60 },
      { id: 'p07', name: 'Perfect Zinc Copper Alkaline RO · Black', brand: 'Perfect', category: 'water-purifiers',
        description: 'The same trusted Perfect RO in a premium black and copper finish. Active copper, zinc and alkaline with save-water design.',
        price: 27000, discount: 0, spec1: 'RO + UV + UF + TDS + Copper', spec2: 'Save-water: over 50% recovery', spec3: 'Premium black & copper finish',
        tag: '', image: 'img-perfect-ro-black.jpg', price_from: false, featured: false, visible: true, order: 70 },
      { id: 'p08', name: 'Perfect Hot & Cold RO Purifier', brand: 'Perfect', category: 'water-purifiers',
        description: 'Purified water hot or cold at the push of a tap. Red glass side panels, chrome taps, child lock on hot water and a drip tray.',
        price: 45000, discount: 12, spec1: 'Hot + cold + RO purified', spec2: 'Child lock on the hot tap', spec3: 'Removable drip tray',
        tag: 'Hot & cold', image: 'img-perfect-hot-cold.jpg', price_from: false, featured: true, visible: true, order: 80 },
      { id: 'p09', name: 'Better Curved-Glass Chimney', brand: 'Better', category: 'kitchen-chimneys',
        description: 'Black curved-glass kitchen chimney with soft-touch buttons, hand-wave on/off and a digital speed display.',
        price: 24500, discount: 8, spec1: 'Touch + hand-wave control', spec2: 'Digital speed display', spec3: 'Bright LED lamps',
        tag: 'Gesture control', image: 'img-better-chimney.jpg', price_from: false, featured: false, visible: true, order: 90 },
      { id: 'p10', name: 'S.K. Energy Curved-Glass Chimney', brand: 'S.K. Energy', category: 'kitchen-chimneys',
        description: 'Slim black chimney with touch buttons for slow, middle and fast suction plus a one-touch clean mode.',
        price: 21500, discount: 0, spec1: '3 suction speeds', spec2: 'One-touch clean mode', spec3: 'Toughened curved glass',
        tag: '', image: 'img-sk-energy-chimney.jpg', price_from: false, featured: false, visible: true, order: 100 },
      { id: 'p11', name: 'Air King Chimney · Teal Steel', brand: 'Air King', category: 'kitchen-chimneys',
        description: 'Eye-catching teal steel chimney with LCD display, fast/slow motor control and lamp. Curved toughened glass.',
        price: 22500, discount: 0, spec1: 'LCD display with clock', spec2: 'Fast / slow motor control', spec3: 'Toughened curved glass',
        tag: '', image: 'img-air-king-chimney.jpg', price_from: false, featured: false, visible: true, order: 110 },
      { id: 'p12', name: 'Perfect Curved-Glass Chimney · Silver', brand: 'Perfect', category: 'kitchen-chimneys',
        description: 'Silver-white chimney with curved black glass, LCD display panel and simple fast/slow, motor and lamp buttons.',
        price: 23500, discount: 0, spec1: 'LCD display panel', spec2: 'Fast / slow motor', spec3: 'LED lamp',
        tag: '', image: 'img-perfect-chimney-silver.jpg', price_from: false, featured: false, visible: true, order: 120 },
      { id: 'p13', name: 'Perfect Curved-Glass Chimney · Black Mirror', brand: 'Perfect', category: 'kitchen-chimneys',
        description: 'Black mirror-finish chimney with curved glass, LCD display and fast/slow motor and lamp controls.',
        price: 23500, discount: 0, spec1: 'LCD display panel', spec2: 'Fast / slow motor', spec3: 'Mirror-black finish',
        tag: '', image: 'img-perfect-chimney-black.jpg', price_from: false, featured: false, visible: true, order: 130 },
      { id: 'p14', name: 'Martin 3-Burner Steel Gas Hob', brand: 'Martin', category: 'gas-stoves',
        description: 'Built-in 3-burner gas hob in brushed stainless steel with two big burners, one small burner and heavy pan supports.',
        price: 27000, discount: 0, spec1: '3 burners: 2 big + 1 small', spec2: 'Brushed stainless-steel top', spec3: 'Heavy square pan supports',
        tag: '', image: 'img-martin-steel-hob.jpg', price_from: false, featured: false, visible: true, order: 140 },
      { id: 'p15', name: 'Martin 3-Burner Glass Gas Hob', brand: 'Martin', category: 'gas-stoves',
        description: 'Black toughened-glass gas hob with three burners and chrome knobs. Smooth top that wipes clean in seconds.',
        price: 24000, discount: 5, spec1: 'Toughened black glass top', spec2: '3 burners: 2 big + 1 small', spec3: 'Easy-clean surface',
        tag: '', image: 'img-martin-glass-hob.jpg', price_from: false, featured: false, visible: true, order: 150 },
      { id: 'p16', name: 'Ultra Electric Geyser', brand: 'Ultra', category: 'geysers',
        description: 'Modern square electric water heater in glossy white with a temperature knob and heating and power lights.',
        price: 16500, discount: 0, spec1: 'Temperature control knob', spec2: 'Heating + power indicator', spec3: 'Compact wall-mounted',
        tag: '', image: 'img-ultra-geyser.jpg', price_from: false, featured: false, visible: true, order: 160 },
      { id: 'p17', name: 'Perfect Zone Electric Geyser', brand: 'Perfect Zone', category: 'geysers',
        description: 'Cream and gold storage geyser with a powerful heating element, advanced safety and a 5-star power-saving rating.',
        price: 17500, discount: 10, spec1: 'Powerful heating element', spec2: 'Advanced level safety', spec3: '5-star power saving',
        tag: '', image: 'img-perfect-zone-geyser.jpg', price_from: false, featured: false, visible: true, order: 170 },
      { id: 'p18', name: 'Perfect Sun 5G Solar Water Heater', brand: 'Perfect Sun', category: 'solar-water-heaters',
        description: 'Our own Perfect Sun brand. Export-quality 5G solar water heating system with vacuum tubes and a stainless-steel tank.',
        price: 55000, discount: 10, spec1: '5G vacuum-tube collectors', spec2: 'Stainless-steel insulated tank', spec3: 'Several tank sizes, ask us',
        tag: 'Our brand', image: 'img-perfect-sun-solar.jpg', price_from: true, featured: true, visible: true, order: 180 },
      { id: 'p19', name: 'Energy King 5G Solar Water Heater', brand: 'Energy King', category: 'solar-water-heaters',
        description: 'Export-quality 5G solar water heating system with evacuated glass tubes and a polished stainless-steel tank.',
        price: 45000, discount: 0, spec1: '5G evacuated vacuum tubes', spec2: 'Polished stainless-steel tank', spec3: 'Several tank sizes, ask us',
        tag: '', image: 'img-energy-king-solar.jpg', price_from: true, featured: false, visible: true, order: 190 }
    ],
    slides: [
      { id: 's1', eyebrow: 'OUR OWN BRAND', title: 'Perfect Sun', highlight: 'solar water heaters.',
        text: 'Export-quality 5G vacuum-tube systems with a stainless-steel tank. Sizes for every family.',
        button: 'See solar heaters', target: 'solar-water-heaters', style: 'orange', icon: 'heater',
        image: 'img-perfect-sun-solar.jpg', badge_big: '10%', badge_small: 'OFF', order: 10, visible: true },
      { id: 's2', eyebrow: 'PURE WATER AT HOME', title: 'RO water purifiers', highlight: 'from Rs. 25,000.',
        text: 'Perfect and Perfect Zone purifiers with RO, UV, UF, copper, zinc and alkaline stages.',
        button: 'See purifiers', target: 'water-purifiers', style: 'cream', icon: 'water',
        image: 'img-perfect-zone-chrome.jpg', badge_big: '', badge_small: '', order: 20, visible: true },
      { id: 's3', eyebrow: 'SMOKE-FREE KITCHEN', title: 'Curved-glass', highlight: 'kitchen chimneys.',
        text: 'Touch, gesture and LCD models from Perfect, Better, Air King and S.K. Energy.',
        button: 'See chimneys', target: 'kitchen-chimneys', style: 'dark', icon: 'hood',
        image: 'img-better-chimney.jpg', badge_big: '', badge_small: '', order: 30, visible: true },
      { id: 's4', eyebrow: 'WINTER OFFERS', title: 'Save up to 12%', highlight: 'this winter.',
        text: 'Offers on purifiers, chimneys, gas hobs, geysers and solar water heaters.',
        button: 'See offers', target: 'offers', style: 'peach', icon: 'offers',
        image: 'img-perfect-hot-cold.jpg', badge_big: '12%', badge_small: 'OFF', order: 40, visible: true }
    ]
  };

  /* ---------- Clean up data coming from Google Sheets ---------- */
  /* ---------- Stock ---------- */
  const STOCK = {
    in:    { label: 'In stock',     short: 'In stock' },
    low:   { label: 'Low stock',    short: 'Few left' },
    out:   { label: 'Out of stock', short: 'Out of stock' },
    order: { label: 'On order',     short: 'On order' }
  };
  function stockOf(v) {
    v = str(v).toLowerCase();
    if (/^out/.test(v) || v === 'no' || v === '0') return 'out';
    if (/^low/.test(v)) return 'low';
    if (/order/.test(v)) return 'order';
    return 'in';
  }
  function qtyOf(v) {
    const raw = str(v);
    if (raw === '') return '';
    const n = Math.floor(Number(raw.replace(/[^0-9.]/g, '')));
    return isNaN(n) ? '' : Math.max(0, n);
  }

  function normalize(data) {
    data = data || {};
    const settings = Object.assign({}, DEMO.settings);
    const inS = data.settings || {};
    Object.keys(inS).forEach(function (k) { settings[k] = str(inS[k]); });

    const categories = (data.categories || []).map(function (c) {
      return {
        id: str(c.id), name: str(c.name) || str(c.id), short: str(c.short) || str(c.name) || str(c.id),
        icon: ICONS[str(c.icon)] ? str(c.icon) : 'box', order: num(c.order), visible: bool(c.visible, true)
      };
    }).filter(function (c) { return c.id; }).sort(function (a, b) { return a.order - b.order; });

    const products = (data.products || []).map(function (p) {
      return {
        id: str(p.id), name: str(p.name), brand: str(p.brand), category: str(p.category), description: str(p.description),
        price: num(p.price), discount: clampDiscount(p.discount),
        spec1: str(p.spec1), spec2: str(p.spec2), spec3: str(p.spec3), tag: str(p.tag), image: str(p.image),
        price_from: bool(p.price_from, false), featured: bool(p.featured, false), visible: bool(p.visible, true),
        order: num(p.order), updated_at: str(p.updated_at), updated_by: str(p.updated_by),
        stock: stockOf(p.stock), stock_qty: qtyOf(p.stock_qty)
      };
    }).filter(function (p) { return p.id && p.name; }).sort(function (a, b) {
      return (b.featured - a.featured) || (a.order - b.order) || a.name.localeCompare(b.name);
    });

    const styles = ['orange', 'cream', 'dark', 'peach'];
    const slides = (data.slides || []).map(function (s) {
      return {
        id: str(s.id), eyebrow: str(s.eyebrow), title: str(s.title), highlight: str(s.highlight), text: str(s.text),
        button: str(s.button), target: str(s.target), style: styles.indexOf(str(s.style)) > -1 ? str(s.style) : 'orange',
        icon: ICONS[str(s.icon)] ? str(s.icon) : 'box', image: str(s.image), badge_big: str(s.badge_big), badge_small: str(s.badge_small),
        order: num(s.order), visible: bool(s.visible, true)
      };
    }).filter(function (s) { return s.id && (s.title || s.highlight); }).sort(function (a, b) { return a.order - b.order; });

    return { settings: settings, categories: categories, products: products, slides: slides };
  }

  /* ---------- Talking to Google Sheets (Apps Script web app) ---------- */
  const API_URL = str((window.AT_CONFIG || {}).API_URL);

  function withTimeout(promise, ms) {
    return new Promise(function (resolve, reject) {
      const t = setTimeout(function () { reject(new Error('timeout')); }, ms);
      promise.then(function (v) { clearTimeout(t); resolve(v); }, function (e) { clearTimeout(t); reject(e); });
    });
  }
  function apiGet(action) {
    const url = API_URL + (API_URL.indexOf('?') > -1 ? '&' : '?') + 'action=' + encodeURIComponent(action || 'public') + '&t=' + Date.now();
    return withTimeout(fetch(url, { method: 'GET', redirect: 'follow' }), 20000).then(function (r) { return r.json(); });
  }
  // Sent as text/plain so the browser does not need a CORS pre-flight (Apps Script can't answer one).
  function apiPost(payload, ms) {
    return withTimeout(fetch(API_URL, {
      method: 'POST', redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }), ms || 30000).then(function (r) { return r.json(); });
  }

  window.AT = {
    ICONS: ICONS, ICON_LABELS: ICON_LABELS, icon: icon, esc: esc, bool: bool, num: num, str: str,
    clampDiscount: clampDiscount, fmt: fmt, finalPrice: finalPrice, telHref: telHref, intlPhone: intlPhone, waHref: waHref,
    parseDate: parseDate, safeUrl: safeUrl, phones: phones, logoText: logoText, imgUrl: imgUrl,
    DEMO: DEMO, normalize: normalize, STOCK: STOCK, stockOf: stockOf, qtyOf: qtyOf,
    API_URL: API_URL, apiGet: apiGet, apiPost: apiPost
  };
})();
 
