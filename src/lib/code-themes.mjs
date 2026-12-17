// Valkey code themes for Expressive Code (every code block on the site: Starlight docs, the CLI
// reference, tutorials, CodeTabs). VS Code theme format. Colors are the brand code tokens from
// src/styles/tokens/code-theme.css (ValkeyDesignSystem, Brand Guidelines section 5); hex values are
// repeated here because Expressive Code needs literal colors at build time.
//
// Dark: BlackDenim background, ColdCream3 text, Candy keywords, BlueAura definitions and numbers,
// MistyIce strings, SummerLavender comments and variables.
// Light: ColdCream3 background, BlackDenim text, PurpleIndigo keywords and definitions,
// PalaceBurgundy strings and numbers. Comments use the muted neutral #56616D (6.1:1 on ColdCream3)
// instead of Burgundy, so a comment never looks like a string.
const BLUE_AURA = '#6983FF';
const BLACK_DENIM = '#1A2026';
const PURPLE_INDIGO = '#30176E';
const BURGUNDY = '#642637';
const CANDY = '#E0A2AF';
const LAVENDER = '#BCB5E7';
const COLD_CREAM_3 = '#F7FBFE';
const MISTY_ICE = '#D3DDE7';
const MUTED_LIGHT = '#56616D';

const scopes = (c) => [
  { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: c.comment, fontStyle: 'italic' } },
  { scope: ['keyword', 'storage', 'storage.type', 'keyword.control', 'keyword.operator.new', 'constant.language'], settings: { foreground: c.keyword } },
  { scope: ['entity.name.function', 'support.function', 'entity.name.type', 'entity.name.class', 'support.class', 'meta.function-call'], settings: { foreground: c.definition } },
  { scope: ['string', 'string.quoted', 'string.template', 'punctuation.definition.string'], settings: { foreground: c.string } },
  { scope: ['constant.numeric', 'constant.other', 'support.constant'], settings: { foreground: c.number } },
  { scope: ['variable', 'variable.other', 'variable.parameter', 'meta.definition.variable'], settings: { foreground: c.variable } },
  { scope: ['entity.other.attribute-name', 'support.type.property-name', 'meta.object-literal.key'], settings: { foreground: c.attribute } },
  { scope: ['keyword.operator', 'punctuation', 'meta.brace'], settings: { foreground: c.punctuation } },
  { scope: ['markup.heading', 'markup.bold'], settings: { foreground: c.definition, fontStyle: 'bold' } },
  { scope: ['markup.inserted'], settings: { foreground: c.insert } },
  { scope: ['markup.deleted'], settings: { foreground: c.delete } },
];

export const valkeyDark = {
  name: 'valkey-dark',
  type: 'dark',
  colors: {
    'editor.background': BLACK_DENIM,
    'editor.foreground': COLD_CREAM_3,
    'editor.selectionBackground': '#6983FF40',
    'editorLineNumber.foreground': '#9BA4AD',
  },
  tokenColors: scopes({ comment: LAVENDER, keyword: CANDY, definition: BLUE_AURA, string: MISTY_ICE, number: BLUE_AURA, variable: LAVENDER, attribute: CANDY, punctuation: COLD_CREAM_3, insert: '#4ADE80', delete: '#F87171' }),
};

export const valkeyLight = {
  name: 'valkey-light',
  type: 'light',
  colors: {
    'editor.background': COLD_CREAM_3,
    'editor.foreground': BLACK_DENIM,
    'editor.selectionBackground': '#6983FF24',
    'editorLineNumber.foreground': MUTED_LIGHT,
  },
  tokenColors: scopes({ comment: MUTED_LIGHT, keyword: PURPLE_INDIGO, definition: PURPLE_INDIGO, string: BURGUNDY, number: BURGUNDY, variable: BLACK_DENIM, attribute: PURPLE_INDIGO, punctuation: BLACK_DENIM, insert: '#15803D', delete: '#B91C1C' }),
};
