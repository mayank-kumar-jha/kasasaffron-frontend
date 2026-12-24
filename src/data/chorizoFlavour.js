const description = {
  en: 'Authentic Iberian chorizo folded into a creamy béchamel, with a bold flavour and a golden, crispy coating.',
  es: 'Auténtico chorizo ibérico integrado en una cremosa bechamel, con un intenso sabor y un rebozado dorado y crujiente.',
  ca: 'Autèntic xoriço ibèric integrat en una beixamel cremosa, amb un sabor intens i un arrebossat daurat i cruixent.',
};

export const CHORIZO_FLAVOUR = {
  id: 9,
  number: 9,
  spanishName: 'Croquetas de Chorizo Ibérico',
  name: {
    en: 'Iberian Chorizo Croquetas',
    es: 'Croquetas de Chorizo Ibérico',
    ca: 'Croquetes de Xoriço Ibèric',
  },
  tagline: {
    en: 'Bold & Full of Character',
    es: 'Intenso y con carácter',
    ca: 'Intensa i amb caràcter',
  },
  slugs: {
    en: 'iberian-chorizo-croquettes',
    es: 'croquetas-de-chorizo-iberico',
    ca: 'croquetes-de-xorico-iberic',
  },
  aliases: ['chorizo', 'xorico', 'chorizo-iberico-croquettes', 'iberian-chorizo-croquetas'],
  image: '/assets/flavours/croquetas-chorizo-iberico-kasa-saffron.webp',
  cardImage: '/assets/flavours/croquetas-chorizo-iberico-card.webp',
  description,
  longDescription: description,
  notes: {
    en: 'Bold · Savoury · Rich',
    es: 'Intenso · Sabroso · Rico',
    ca: 'Intens · Saborós · Ric',
  },
  ingredients: {
    en: 'Iberian chorizo, milk, wheat flour, onion, butter',
    es: 'Chorizo ibérico, leche, harina de trigo, cebolla, mantequilla',
    ca: 'Xoriço ibèric, llet, farina de blat, ceba, mantega',
  },
  pairing: {
    en: 'Serve with your favourite Spanish tapas and a glass of red wine.',
    es: 'Ideal para acompañar otras tapas españolas y una copa de vino tinto.',
    ca: 'Ideal per acompanyar altres tapes espanyoles i una copa de vi negre.',
  },
  price500g: 12,
  price1kg: 20,
};

const CHORIZO_KEYWORDS = ['chorizo', 'xoriço', 'xorico'];

export const CHORIZO_ALLERGENS = {
  keywords: CHORIZO_KEYWORDS,
  contains: {
    en: ['Gluten (wheat)', 'Milk'],
    es: ['Gluten (trigo)', 'Leche'],
    ca: ['Gluten (blat)', 'Llet'],
  },
  traces: {
    en: ['Crustaceans', 'Fish', 'Celery', 'Sulphites', 'Molluscs'],
    es: ['Crustáceos', 'Pescado', 'Apio', 'Sulfitos', 'Moluscos'],
    ca: ['Crustacis', 'Peix', 'Api', 'Sulfits', 'Mol·luscs'],
  },
};

export const CHORIZO_INGREDIENTS = {
  keywords: CHORIZO_KEYWORDS,
  ingredients: {
    en: '<strong>Milk</strong> (66.84%), chorizo (11.57%), <strong>wheat flour</strong> (8.36%), onion (6.68%), margarine (2.57%), <strong>butter</strong> (1.93%), olive oil (1.29%), gelatine (0.35%), chorizo powder (0.26%), fine salt (0.13%) and white pepper (0.03%). Batter (<strong>wheat flour</strong>, <strong>wheat starch</strong>, water, thickener: E 412), gelatine, garlic, salt and pepper. May contain traces of <strong>crustaceans</strong>, <strong>fish</strong>, <strong>celery</strong>, <strong>sulphites</strong> and <strong>molluscs</strong>.',
    es: '<strong>Leche</strong> (66,84 %), chorizo (11,57 %), <strong>harina de trigo</strong> (8,36 %), cebolla (6,68 %), margarina (2,57 %), <strong>mantequilla</strong> (1,93 %), aceite de oliva (1,29 %), gelatina (0,35 %), chorizo en polvo (0,26 %), sal fina (0,13 %) y pimienta blanca (0,03 %). Encolante (<strong>harina de trigo</strong>, <strong>almidón de trigo</strong>, agua, espesante: E 412), gelatina, ajo, sal y pimienta. Puede contener trazas de <strong>crustáceos</strong>, <strong>pescado</strong>, <strong>apio</strong>, <strong>sulfitos</strong> y <strong>moluscos</strong>.',
    ca: '<strong>Llet</strong> (66,84 %), xoriço (11,57 %), <strong>farina de blat</strong> (8,36 %), ceba (6,68 %), margarina (2,57 %), <strong>mantega</strong> (1,93 %), oli d’oliva (1,29 %), gelatina (0,35 %), xoriço en pols (0,26 %), sal fina (0,13 %) i pebre blanc (0,03 %). <strong>Farina de blat</strong>, oli d’oliva verge extra, encolant (<strong>farina de blat</strong>, <strong>midó de blat</strong>, aigua, espessidor: E 412), gelatina, all, sal i pebre. Pot contenir traces de <strong>crustacis</strong>, <strong>peix</strong>, <strong>api</strong>, <strong>sulfits</strong> i <strong>mol·luscs</strong>.',
  },
};
