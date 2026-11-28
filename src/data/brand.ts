// Content for /brand/. Source: Valkey Brand Guidelines v2.0 (valkey_brand_guidelines.pdf)
// and the LF Projects Trademark Policy (https://lfprojects.org/policies/trademark-policy/).
// Asset files live in public/brand/ (copied from valkey-shareable-content/valkey-brand).

export interface Swatch { name: string; hex: string; rgb: string; use: string; cmyk?: string; pantone?: string; dark?: boolean }

export const coreColors: Swatch[] = [
  { name: 'ValkeyBlueAura', hex: '#6983FF', rgb: '105, 131, 255', use: 'Brand accent, icon, focus, large fields, gradients', cmyk: '63, 51, 0, 0', pantone: '2718 C' },
  { name: 'ValkeyBlackDenim', hex: '#1A2026', rgb: '26, 32, 38', use: 'Primary text, dark backgrounds, footer, code surfaces', cmyk: '79, 68, 60, 71', pantone: 'Black C' },
  { name: 'ValkeyBestWhite', hex: '#FFFDFA', rgb: '255, 253, 250', use: 'Preferred light brand background' },
];

export const supportingColors: Swatch[] = [
  { name: 'ValkeyPurpleIndigo', hex: '#30176E', rgb: '48, 23, 110', use: 'Dark brand fields, headings, gradients', cmyk: '95, 100, 20, 14', pantone: '2685 C' },
  { name: 'ValkeyPalaceBurgundy', hex: '#642637', rgb: '100, 38, 55', use: 'Editorial accent, notices, dark text accent', cmyk: '39, 92, 60, 42', pantone: '7421 C' },
  { name: 'ValkeyCandy', hex: '#E0A2AF', rgb: '224, 162, 175', use: 'Highlight on dark fields, illustration', cmyk: '4, 45, 15, 0', pantone: '494 C' },
  { name: 'ValkeySummerLavender', hex: '#BCB5E7', rgb: '188, 181, 231', use: 'Highlight on dark fields, illustration, secondary surfaces', cmyk: '24, 27, 0, 0', pantone: '2705 C' },
];

export const neutralColors: Swatch[] = [
  { name: 'ValkeyColdCream3', hex: '#F7FBFE', rgb: '247, 251, 254', use: 'Cool light surface and code text' },
  { name: 'ValkeyMistyIce', hex: '#D3DDE7', rgb: '211, 221, 231', use: 'Borders and separators on light surfaces' },
  { name: 'Logo Light', hex: '#E7E4F4', rgb: '231, 228, 244', use: 'Embedded light wordmark color; logo use only' },
  { name: 'Pure White', hex: '#FFFFFF', rgb: '255, 255, 255', use: 'White logo artwork and high-contrast UI surfaces' },
];

export const gradients = {
  light: [
    { name: 'Ice Aura', token: '--valkey-light-ice-aura', seq: 'BestWhite → MistyIce → BlueAura', use: 'Technical hero backgrounds, diagrams, presentation covers (default light)' },
    { name: 'Lavender Sky', token: '--valkey-light-lavender-sky', seq: 'ColdCream3 → SummerLavender → BlueAura', use: 'Community, feature, and ecosystem sections' },
    { name: 'Candy Bloom', token: '--valkey-light-candy-bloom', seq: 'BestWhite → Candy → SummerLavender', use: 'Events, announcements, editorial and social graphics' },
    { name: 'Misty Lavender', token: '--valkey-light-misty-lavender', seq: 'ColdCream3 → MistyIce → SummerLavender', use: 'Documentation, quiet section backgrounds, neutral cards' },
    { name: 'Candy Frost', token: '--valkey-light-candy-frost', seq: 'MistyIce → BestWhite → Candy', use: 'Warm highlights, contributor stories, secondary callouts' },
  ],
  dark: [
    { name: 'Midnight Aura', token: '--valkey-dark-midnight-aura', seq: 'BlackDenim → PurpleIndigo → BlueAura', use: 'Primary dark hero, campaign cover, product launch (default dark)' },
    { name: 'Blue Descent', token: '--valkey-dark-blue-descent', seq: 'BlueAura → PurpleIndigo → BlackDenim', use: 'Full-height hero, vertical banner, section transition' },
    { name: 'Indigo Pulse', token: '--valkey-dark-indigo-pulse', seq: 'BlackDenim → PurpleIndigo → BlueAura', use: 'Wide headers, event signage, horizontal feature bands' },
    { name: 'Indigo Dusk', token: '--valkey-dark-indigo-dusk', seq: 'BlackDenim → PurpleIndigo → SummerLavender', use: 'Editorial title card, community story, subdued dark panel' },
    { name: 'Lavender Descent', token: '--valkey-dark-lavender-descent', seq: 'SummerLavender → PurpleIndigo → BlackDenim', use: 'Presentation title slide, portrait graphic, vertical stage screen' },
  ],
};

export const pairings = [
  { bg: 'ValkeyBestWhite or ValkeyColdCream3', normal: 'ValkeyBlackDenim, ValkeyPurpleIndigo, or ValkeyPalaceBurgundy', accent: 'ValkeyBlueAura' },
  { bg: 'ValkeyBlackDenim', normal: 'ValkeyBestWhite, ValkeyColdCream3, ValkeyCandy, ValkeySummerLavender, or ValkeyBlueAura', accent: 'Logo Light' },
  { bg: 'ValkeyPurpleIndigo', normal: 'ValkeyBestWhite, ValkeyColdCream3, ValkeyCandy, or ValkeySummerLavender', accent: 'ValkeyBlueAura' },
  { bg: 'ValkeyBlueAura', normal: 'ValkeyBlackDenim', accent: 'ValkeyBestWhite or ValkeyPurpleIndigo, only at large sizes' },
];

export interface LogoVariant { bg: string; surface: string; note: string; items: { kind: 'Horizontal' | 'Stacked' | 'Icon'; file: string; label: string }[] }

export const logoVariants: LogoVariant[] = [
  { bg: 'Light or ValkeyBestWhite background', surface: '#FFFDFA', note: 'Full color', items: [
    { kind: 'Horizontal', file: 'valkey-horizontal-color', label: 'Full color' },
    { kind: 'Stacked', file: 'valkey-stacked-color', label: 'Full color' },
    { kind: 'Icon', file: 'valkey-icon-periwinkle', label: 'ValkeyBlueAura' } ] },
  { bg: 'Dark, purple, or dark photographic background', surface: '#30176E', note: 'Full color with light wordmark', items: [
    { kind: 'Horizontal', file: 'valkey-horizontal-color-light', label: 'Light wordmark' },
    { kind: 'Stacked', file: 'valkey-stacked-color-light', label: 'Light wordmark' },
    { kind: 'Icon', file: 'valkey-icon-white', label: 'White' } ] },
  { bg: 'One-color dark artwork on a light background', surface: '#F7FBFE', note: 'Black', items: [
    { kind: 'Horizontal', file: 'valkey-horizontal-black', label: 'Black' },
    { kind: 'Stacked', file: 'valkey-stacked-black', label: 'Black' },
    { kind: 'Icon', file: 'valkey-icon-black', label: 'Black' } ] },
  { bg: 'One-color light artwork on a dark background', surface: '#1A2026', note: 'White', items: [
    { kind: 'Horizontal', file: 'valkey-horizontal-white', label: 'White' },
    { kind: 'Stacked', file: 'valkey-stacked-white', label: 'White' },
    { kind: 'Icon', file: 'valkey-icon-white', label: 'White' } ] },
];

export const minimumSizes = [
  { logo: 'Horizontal', digital: '120 px wide', print: '32 mm wide' },
  { logo: 'Stacked', digital: '96 px wide', print: '25 mm wide' },
  { logo: 'Icon only', digital: '16 px square', print: '6 mm square' },
];

export const logoDos = [
  'Use the full-color horizontal logo wherever space permits: website headers, documentation, event materials, presentations, co-branded layouts.',
  'Use the stacked logo when the area is close to square (booth panel, social card, sticker, centered title page).',
  'Use the icon for favicons, app icons, avatars and small badges, where the full wordmark has already been established nearby.',
  'Use the variant designed for the background. SVG for web, print, signage and presentations; PNG only where SVG is not supported.',
  'Keep at least 1X of clear space on every side, and respect the minimum sizes.',
  'Prefer a solid ValkeyBestWhite, ValkeyColdCream3, ValkeyBlackDenim or ValkeyPurpleIndigo field. On photographs, use a quiet area with strong contrast, or add a solid or sufficiently opaque brand-color field.',
  'Co-branding: keep Valkey and partner logos optically balanced, separate them by at least 1X, and use a thin neutral divider only when needed to clarify ownership.',
];

export interface LogoDont { id: string; text: string }
export const logoDonts: LogoDont[] = [
  { id: 'recolor', text: 'Change any logo color.' },
  { id: 'retype', text: 'Rebuild or retype the wordmark.' },
  { id: 'rearrange', text: 'Alter, remove, or rearrange logo elements.' },
  { id: 'distort', text: 'Stretch, compress, skew, rotate, or crop the logo.' },
  { id: 'effects', text: 'Add an outline, glow, bevel, texture, or drop shadow.' },
  { id: 'container', text: 'Place the logo in a container that touches its clear space.' },
  { id: 'contrast', text: 'Use a low-contrast logo variant.' },
  { id: 'inside', text: 'Place text or imagery inside the symbol.' },
  { id: 'animate', text: 'Animate individual logo parts in a way that changes the mark.' },
  { id: 'pattern', text: 'Use the Valkey symbol as a decorative bullet or repeated background pattern.' },
];

export const logoDontExtras = [
  'Use the icon as a replacement for the full logo on a viewer\u2019s first encounter with Valkey.',
  'Recolor an SVG or apply a CSS filter when an approved asset is available.',
  'Substitute another tint for the light wordmark color embedded in the official artwork.',
  'Add an outline or drop shadow to fix a busy photograph; use a solid or opaque brand-color field instead.',
  'Combine the Valkey logo with another mark to create a new logo without project approval.',
  'Use the Valkey icon as a generic database, security, or navigation symbol.',
];

export interface FontFamily { name: string; role: string; use: string; files: { label: string; href: string }[]; license: string; css: string }
export const fonts: FontFamily[] = [
  { name: 'Play', role: 'Titles and display', use: 'Titles, headings, hero statements, short display copy. Regular (400) and Bold (700). Avoid long paragraphs, dense tables and small labels.',
    files: [{ label: 'Play-Regular.woff2', href: '/brand/fonts/play/Play-Regular.woff2' }, { label: 'Play-Bold.woff2', href: '/brand/fonts/play/Play-Bold.woff2' }], license: '/brand/fonts/play/OFL.txt', css: '"Play", "Arial Narrow", sans-serif' },
  { name: 'Open Sans', role: 'Body and interface', use: 'Body copy, navigation, labels, forms, tables, long-form documentation. Regular 400, Semibold 600, Bold 700. Line height 1.5 to 1.7. Never scale it horizontally to fake condensed text.',
    files: [{ label: 'OpenSans-Variable.woff2', href: '/brand/fonts/open-sans/OpenSans-Variable.woff2' }], license: '/brand/fonts/open-sans/OFL.txt', css: '"Open Sans", "Segoe UI", sans-serif' },
  { name: 'Cascadia Code', role: 'Code and terminal', use: 'Source code, commands, configuration, terminal output, inline code. Regular 400, Semibold 600 only for deliberate emphasis. Disable ligatures where exact characters matter.',
    files: [{ label: 'CascadiaCode-Variable.woff2', href: '/brand/fonts/cascadia-code/CascadiaCode-Variable.woff2' }], license: '/brand/fonts/cascadia-code/OFL.txt', css: '"Cascadia Code", "SFMono-Regular", Consolas, monospace' },
  { name: 'Inter', role: 'Logo construction only', use: 'Identifies the family associated with logo work. It is not permission to recreate the wordmark; use the supplied logo artwork.',
    files: [{ label: 'Inter-Variable.woff2', href: '/brand/fonts/inter/Inter-Variable.woff2' }], license: '/brand/fonts/inter/OFL.txt', css: '"Inter", sans-serif' },
];

export const typeScale = [
  { style: 'Hero title', mobile: '40 px', desktop: '70 px', face: 'Play Bold', lh: '1.0–1.1' },
  { style: 'Section display', mobile: '38 px', desktop: '60 px', face: 'Play Bold', lh: '1.1–1.2' },
  { style: 'Page title / H1', mobile: '32 px', desktop: '40 px', face: 'Play Bold', lh: '1.1–1.2' },
  { style: 'H2', mobile: '24 px', desktop: '32 px', face: 'Play Bold', lh: '1.2' },
  { style: 'H3', mobile: '20 px', desktop: '24 px', face: 'Play Bold or Regular', lh: '1.2–1.3' },
  { style: 'Body', mobile: '18 px', desktop: '18 px', face: 'Open Sans Regular', lh: '1.5–1.7' },
  { style: 'Navigation / button', mobile: '16 px', desktop: '16 px', face: 'Open Sans Semibold', lh: '1.2–1.4' },
  { style: 'Caption / metadata', mobile: '14 px', desktop: '14–15 px', face: 'Open Sans Regular', lh: '1.4–1.5' },
  { style: 'Code', mobile: '14 px', desktop: '16 px', face: 'Cascadia Code Regular', lh: '1.5–1.6' },
];

export const fontFaceCss = `@font-face {
  font-family: "Play";
  src: url("/brand/fonts/play/Play-Regular.woff2") format("woff2");
  font-weight: 400; font-display: swap;
}
@font-face {
  font-family: "Play";
  src: url("/brand/fonts/play/Play-Bold.woff2") format("woff2");
  font-weight: 700; font-display: swap;
}
@font-face {
  font-family: "Open Sans";
  src: url("/brand/fonts/open-sans/OpenSans-Variable.woff2") format("woff2");
  font-weight: 300 800; font-display: swap;
}
@font-face {
  font-family: "Cascadia Code";
  src: url("/brand/fonts/cascadia-code/CascadiaCode-Variable.woff2") format("woff2");
  font-weight: 200 700; font-display: swap;
}

:root {
  --font-display: "Play", "Arial Narrow", sans-serif;
  --font-body: "Open Sans", "Segoe UI", sans-serif;
  --font-code: "Cascadia Code", "SFMono-Regular", Consolas, monospace;
}

code, pre, kbd, samp { font-variant-ligatures: none; }`;

export const tokensCss = `:root {
  --valkey-blue-aura: #6983FF;
  --valkey-black-denim: #1A2026;
  --valkey-palace-burgundy: #642637;
  --valkey-purple-indigo: #30176E;
  --valkey-candy: #E0A2AF;
  --valkey-summer-lavender: #BCB5E7;
  --valkey-best-white: #FFFDFA;
  --valkey-misty-ice: #D3DDE7;
  --valkey-cold-cream-3: #F7FBFE;

  --color-canvas: var(--valkey-best-white);
  --color-surface: var(--valkey-cold-cream-3);
  --color-border: var(--valkey-misty-ice);
  --color-text: var(--valkey-black-denim);
  --color-heading: var(--valkey-purple-indigo);
  --color-accent: var(--valkey-blue-aura);

  --layout-max: 1400px;
  --content-max: 890px;
  --radius-card: 20px;
  --radius-inner: 10px;
  --radius-pill: 999px;
}`;

export const shapes = [
  { el: 'Large content card or section panel', r: '18–20 px' },
  { el: 'Inner card or code block', r: '8–10 px' },
  { el: 'Compact control', r: '4–8 px' },
  { el: 'Pill button or tag', r: '24–30 px, or 50% of control height' },
  { el: 'Avatar or circular icon field', r: '50%' },
];

export const designRules = [
  { h: 'Layout', items: ['Maximum page width 1400px; hero content up to 1200px.', 'Readable prose generally no wider than 800–890px.', 'Breakpoints at 768px, 1024px and 1400px.', 'Spacing rhythm of 10px, with frequent 20, 30, 40 and 80px steps.', 'Use generous whitespace; reduce columns before reducing type size.'] },
  { h: 'Cards', items: ['Light surface, 20–30px internal padding, subtle border or blue-tinted shadow.', 'A clear title, concise body and one primary action.', 'Dark cards may use ValkeyPurpleIndigo or #2D2471 with ValkeyBestWhite or ValkeyColdCream3 text.'] },
  { h: 'Buttons and links', items: ['Sentence case for most buttons; uppercase only for short hero calls to action.', 'Primary buttons: ValkeyBlackDenim, ValkeyPurpleIndigo, or a light button on a dark hero.', 'ValkeyBlueAura for borders, focus rings, icons and large labels when contrast is sufficient.', 'Visible hover and keyboard-focus treatment. Underline body links so they do not rely on color alone.'] },
  { h: 'Tables', items: ['ValkeyPurpleIndigo header with white text for high emphasis.', 'ValkeyBlackDenim text on light rows; ValkeyMistyIce borders; subtle alternating rows.', 'Never use ValkeyCandy, ValkeySummerLavender or ValkeyBlueAura as normal-size text on light rows.'] },
  { h: 'Photography and illustration', items: ['Technical, open, collaborative and human imagery.', 'Integrate photography with a ValkeyPurpleIndigo overlay while keeping the image recognizable.', 'Clean, high-contrast diagrams with ValkeyBlueAura as the connective accent; Candy and SummerLavender for secondary nodes.', 'Avoid generic neon gradients, glossy 3D decoration and visual noise.'] },
];

export const iconRules = {
  dos: [
    'Use simple, recognizable icons with a consistent stroke weight or a consistent solid style.',
    'Typical interface sizes are 16–24px; feature-card icons may be 40–48px.',
    'Use the outline set on any background (it follows currentColor). Use the duotone set when you want the ValkeyBlueAura tint.',
    'Supply text labels for unfamiliar icons and accessible names for actionable icons.',
    'Keep third-party and social logos faithful to their owners\u2019 brand requirements.',
  ],
  donts: [
    'Do not use the Valkey logo symbol as a generic database, security, or navigation icon.',
    'Do not mix outline and solid icon styles in one row.',
    'Do not change stroke width, rotate, or stretch an icon.',
    'Do not communicate status by color alone; pair color with a label, shape or icon.',
    'Do not load icons through <img> if you need them to follow text color; inline the SVG.',
  ],
};

export const codeThemes = {
  dark: [
    ['Background', 'ValkeyBlackDenim', '#1A2026'], ['Default text', 'ValkeyColdCream3', '#F7FBFE'], ['Keyword', 'ValkeyCandy', '#E0A2AF'],
    ['Definition, number, prompt, focus', 'ValkeyBlueAura', '#6983FF'], ['String', 'ValkeyMistyIce', '#D3DDE7'], ['Comment', 'ValkeySummerLavender', '#BCB5E7'], ['Operator and punctuation', 'ValkeyColdCream3', '#F7FBFE'],
  ],
  light: [
    ['Background', 'ValkeyColdCream3', '#F7FBFE'], ['Default text', 'ValkeyBlackDenim', '#1A2026'], ['Keyword and definition', 'ValkeyPurpleIndigo', '#30176E'],
    ['String and number', 'ValkeyPalaceBurgundy', '#642637'], ['Comment (italic)', 'ValkeyPalaceBurgundy', '#642637'], ['Selection, focus, active line', 'Light tint of ValkeyBlueAura', '#6983FF'], ['Operator and punctuation', 'ValkeyBlackDenim', '#1A2026'],
  ],
};

export const voice = [
  ['Direct', 'Lead with what the reader can do or needs to know.'],
  ['Technical but readable', 'Use exact terminology and explain unfamiliar concepts plainly.'],
  ['Evidence-based', 'Support performance and reliability claims with data.'],
  ['Community-centered', 'Recognize contributors and the open source project.'],
  ['Confident, not inflated', 'Avoid unsupported superlatives and sales-heavy language.'],
];

export const writing = [
  'Write the project name as Valkey, not VALKEY, except when the surrounding design intentionally uses all-uppercase display text.',
  'Use Valkey.io only when referring specifically to the website.',
  'Use open source without a hyphen.',
  'Use high-performance before a noun.',
  'Preserve exact capitalization, commands, configuration keys and output in technical examples.',
  'Prefer short headings and descriptive link text.',
];

export const accessibility = [
  'Meet WCAG AA contrast at minimum: 4.5:1 for normal text, 3:1 for large text and meaningful non-text controls.',
  'ValkeyBlueAura on a light background is about 3.3:1: reserve it for large text, controls, focus indicators, icons and decoration. White on ValkeyBlueAura is also about 3.3:1: not for body text.',
  'Preserve visible keyboard focus.',
  'Never communicate status by color alone.',
  'Alt text should communicate purpose. For a linked home logo, "Valkey" is usually enough; use empty alt text when a repeated logo is purely decorative.',
  'Support text resizing and reflow at narrow widths; avoid essential text inside raster images.',
  'Add captions or transcripts to meaningful audio and video.',
  'Keep animation optional and respect prefers-reduced-motion.',
];

// ---- Trademark permission (LF Projects, LLC) ----
export const LF_EMAIL = 'trademarks@lfprojects.org';
export const LF_POLICY = 'https://lfprojects.org/policies/trademark-policy/';

export const noPermission = [
  'Making true, factual statements about Valkey (fair use of the word mark), as long as you do not state or imply that Valkey or LF Projects produces, endorses or supports your company, product or service.',
  'Using the official Valkey logo as a link to the Valkey home page (or a relevant LF Projects page), with the official logo files.',
  'Private, personal use: t-shirts, stickers and caps for yourself and friends, meaning people from whom you receive nothing of value in return.',
  'Describing compatibility with the approved naming forms below.',
];

export const needPermission = [
  'The Valkey logo on posters, brochures, signs, websites or other marketing materials that promote your events, products or services.',
  'The Valkey logo on the cover of a book or magazine.',
  'Any commercial or marketing use of Valkey names or logos beyond what the policy expressly permits.',
  'Referring to a product or service as certified under an LF Projects mark. This needs completed compliance testing and explicit authorization.',
];

export const neverAllowed = [
  'Using Valkey as a verb or noun, in the plural or possessive. Use it as an adjective followed by the generic noun ("the Valkey datastore").',
  'Altering, abbreviating, hyphenating, or displaying the mark in parts; adding color variations or superimposed elements to the logo.',
  'Using Valkey in your domain name, product name, or company logo or design.',
  'Combining the mark with another mark.',
  'Using it more prominently than your own company, product or service name.',
  'Claiming ownership, or registering Valkey as a trademark, trade name, domain name or "doing business as" name.',
  'Using it in a way that disparages Valkey or LF Projects, or in false or misleading promotion.',
];

export const naming = {
  correct: [
    '<your product name> for Valkey',
    '<your product or company name> plug-in for Valkey',
    '<your product name> compatible with Valkey',
    '<your product name> for use with Valkey',
    'Quick Start for Valkey by <your company name>',
  ],
  incorrect: [
    'Valkey <your product name>',
    'Valkey by <your company name>',
    'Valkey – <your product name>',
    '<your product or company name> – Valkey',
    'Valkey Quick Start by <your company name>',
  ],
};

export const requestSteps = [
  { h: 'Check whether you need to ask', p: 'Compare your use with the lists above. Factual references, links to the project home page and personal non-commercial items do not need written permission.' },
  { h: 'Collect the official assets', p: 'Use the logo files on this page. The policy requires the official versions of the logos, obtained from LF Projects or its projects. Do not redraw or recolor them.' },
  { h: 'Email LF Projects, LLC', p: `Write to ${LF_EMAIL}. Describe the use and attach a draft or mockup of the material (checklist below).` },
  { h: 'Wait for written permission', p: 'Do not publish or print before you have it in writing. The policy does not publish a response time, so plan ahead for printed or event material.' },
  { h: 'Follow the conditions and keep the record', p: 'Use only the approved form, add the trademark notice, and keep the written permission with the project files.' },
];

export const requestChecklist = [
  'Your name, organization, role and contact details.',
  'What you are making: product, event, website, publication, merchandise, signage.',
  'Where and how it will appear: URL or venue, printed or digital, expected audience and quantity, dates.',
  'Whether it is commercial or free, and whether you receive anything of value for it.',
  'Which Valkey assets you want to use (file names from this page) and the exact wording around the mark.',
  'Any partner or sponsor marks that will appear next to it.',
  'A draft or mockup showing the placement, size and clear space.',
];

export const trademarkNotice = 'Valkey® is a registered trademark of LF Projects, LLC. The Valkey logo is a trademark of LF Projects, LLC.';

export function requestMailto(): string {
  const subject = 'Valkey trademark and logo permission request';
  const body = [
    'Hello LF Projects trademarks team,',
    '',
    'I would like written permission to use the Valkey name and/or logo.',
    '',
    'Name / organization / role:',
    'What I am making (product, event, website, publication, merchandise):',
    'Where and how it will appear (URL or venue, print or digital, audience, quantity, dates):',
    'Commercial or free; do I receive anything of value:',
    'Assets and wording (file names, exact text around the mark):',
    'Partner or sponsor marks shown alongside:',
    'Draft or mockup: attached',
    '',
    'I have read the LF Projects Trademark Policy and the Valkey brand guidelines.',
    '',
    'Thank you,',
  ].join('\n');
  return `mailto:${LF_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const downloads = [
  { h: 'Documents', items: [
    { label: 'Valkey Brand Guidelines v2.0 (PDF)', href: '/brand/docs/valkey_brand_guidelines.pdf' },
    { label: 'Valkey One-Pager 2026.07 (PDF)', href: '/brand/docs/Valkey-One-Pager_v2026.07.pdf' },
  ] },
  { h: 'Tokens', items: [{ label: 'valkey-gradients.css', href: '/brand/valkey-gradients.css' }, { label: 'Icon manifest (JSON)', href: '/brand/icons/manifest.json' }] },
];
