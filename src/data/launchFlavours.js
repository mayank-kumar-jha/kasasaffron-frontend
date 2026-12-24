// Shared behaviour for newly launched flavours: badge, carousel position,
// availability, CMS merge and the admin "add" template.
import { CHORIZO_FLAVOUR } from './chorizoFlavour.js';
import { PEREJIL_FLAVOUR, PEREJIL_KEYWORDS } from './perejilFlavour.js';

// Order here is carousel order while the NEW badge is showing.
export const LAUNCHES = [
  {
    data: PEREJIL_FLAVOUR,
    keywords: PEREJIL_KEYWORDS,
    newUntil: '2027-03-31T00:00:00+02:00',
    adminLabel: 'Add Bacalao y Perejil',
  },
  {
    data: CHORIZO_FLAVOUR,
    keywords: ['chorizo', 'xoriço', 'xorico'],
    newUntil: '2027-02-28T00:00:00+01:00',
    adminLabel: 'Add Chorizo Ibérico',
  },
];

export const UNAVAILABLE_LABELS = {
  en: 'Currently unavailable',
  es: 'No disponible actualmente',
  ca: 'No disponible actualment',
};

export const PRICE_PLACEHOLDER = 'XX.XX';
export const formatPrice = (price) => (price ? Number(price).toFixed(2) : PRICE_PLACEHOLDER);

export function findLaunch(flavour) {
  if (!flavour) return null;
  const name = typeof flavour.name === 'object' && flavour.name ? Object.values(flavour.name).join(' ') : flavour.name;
  const text = `${name || ''} ${flavour.spanishName || ''} ${flavour.slug || ''}`.toLowerCase();
  return LAUNCHES.find(launch => launch.keywords.some(keyword => text.includes(keyword))) || null;
}

export const isLaunchFlavour = (flavour) => Boolean(findLaunch(flavour));

export const isSameLaunch = (a, b) => {
  const launch = findLaunch(a);
  return Boolean(launch) && launch === findLaunch(b);
};

export function hasNewFlavourBadge(flavour, now = Date.now()) {
  const launch = findLaunch(flavour);
  return Boolean(launch) && now < Date.parse(launch.newUntil);
}

// Existing flavours can always be ordered. A launch flavour needs an active CMS
// record (or the local preview) and, in every case, a price.
export function canOrderFlavour(flavour, cmsFlavours, allowPreview = false) {
  const launch = findLaunch(flavour);
  if (!launch) return true;
  const existing = cmsFlavours.find(f => findLaunch(f) === launch);
  const listed = existing ? Boolean(existing.id && (!existing.status || existing.status === 'ACTIVE')) : allowPreview;
  const record = { ...launch.data, ...existing };
  return listed && Boolean(record.price500g && record.price1kg);
}

function mergeLaunch(launch, existing) {
  const base = launch.data;
  const image = existing?.image || base.image;
  const isLaunchImage = image === base.image || image === `https://www.kasasaffron.com${base.image}`;
  const merged = {
    ...base,
    ...existing,
    image: isLaunchImage ? base.image : image,
    cardImage: isLaunchImage ? base.cardImage : image,
    slugs: base.slugs,
    aliases: base.aliases,
    number: base.number,
  };
  for (const field of ['name', 'tagline', 'description', 'notes', 'ingredients']) {
    const cmsValues = existing?.[field];
    if (cmsValues && typeof cmsValues === 'object') {
      merged[field] = {
        en: cmsValues.en || base[field]?.en,
        es: cmsValues.es || base[field]?.es,
        ca: cmsValues.ca || cmsValues.cat || base[field]?.ca,
      };
    } else if (!cmsValues) {
      merged[field] = base[field];
    }
  }
  return merged;
}

// Show launch cards before CMS registration, and use the CMS product when available.
// Flavours still marked as new come first; the rest follow the existing ones.
export function withLaunchFlavours(flavours) {
  const others = flavours.filter(flavour => !isLaunchFlavour(flavour));
  const first = [];
  const last = [];
  for (const launch of LAUNCHES) {
    const existing = flavours.find(flavour => findLaunch(flavour) === launch);
    if (existing?.status && existing.status !== 'ACTIVE') continue;
    const merged = mergeLaunch(launch, existing);
    (hasNewFlavourBadge(merged) ? first : last).push(merged);
  }
  return [...first, ...others, ...last];
}

// The product page's version of a launch flavour: CMS values win when registered.
export function withCmsData(flavour, cmsFlavours) {
  const launch = findLaunch(flavour);
  if (!launch) return flavour;
  const existing = cmsFlavours.find(f => findLaunch(f) === launch && (!f.status || f.status === 'ACTIVE'));
  return existing ? mergeLaunch(launch, existing) : flavour;
}

export function createAdminDraft(launch) {
  const { name, tagline, description, notes, ingredients, spanishName, price500g, price1kg, image } = launch.data;
  const adminTranslations = (value) => ({ en: '', es: '', ca: '', ...value, cat: value?.ca || '' });
  return {
    id: null,
    name: adminTranslations(name),
    tagline: adminTranslations(tagline),
    description: adminTranslations(description),
    notes: adminTranslations(notes),
    ingredients: adminTranslations(ingredients),
    spanishName,
    price500g: price500g ?? '',
    price1kg: price1kg ?? '',
    image: `https://www.kasasaffron.com${image}`,
  };
}
