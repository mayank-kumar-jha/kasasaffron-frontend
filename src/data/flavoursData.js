// Full data, multilingual content, SEO metadata, and allergen profiles for Kasa Saffron Gourmet Croquettes
import { CHORIZO_FLAVOUR, CHORIZO_ALLERGENS, CHORIZO_INGREDIENTS } from './chorizoFlavour.js';
import { PEREJIL_FLAVOUR, PEREJIL_ALLERGENS, PEREJIL_INGREDIENTS } from './perejilFlavour.js';

export const FLAVOURS = [
  PEREJIL_FLAVOUR,
  CHORIZO_FLAVOUR,
  {
    id: 1,
    spanishName: "Croquetas de Jamón Ibérico",
    name: {
      en: "Iberian Ham Croquettes",
      es: "Croquetas de Jamón Ibérico",
      ca: "Croquetes de Pernil Ibèric"
    },
    tagline: {
      en: "The Soul of Spain",
      es: "El Alma de España",
      ca: "L'Ànima d'Espanya"
    },
    slugs: {
      en: "iberian-ham-croquettes",
      es: "croquetas-de-jamon-iberico",
      ca: "croquetes-de-pernil-iberic"
    },
    aliases: ["jamon", "croquetas-jamon-iberico", "iberico", "iberian-ham", "pernil-iberic"],
    image: "/assets/flavours/croquetas-jamon-iberico-kasa-saffron.webp",
    description: {
      en: "Premium Iberian ham folded into a silky béchamel and coated in a golden, crunchy breadcrumb.",
      es: "Exquisito jamón ibérico mezclado con una cremosa bechamel y un rebozado dorado y crujiente.",
      ca: "Exquisit pernil ibèric barrejat amb una cremosa beixamel i un arrebossat daurat i cruixent."
    },
    longDescription: {
      en: "Our flagship Iberian Ham Croquettes honor Spain's most revered culinary tradition. We slowly infuse extra virgin olive oil and silky whole milk with hand-diced 50% Iberian breed cured ham, creating a melt-in-the-mouth bechamel enveloped in an artisan golden panko-crust. Balanced, deeply savory, and infused with saffron warmth.",
      es: "Nuestras croquetas insignia de Jamón Ibérico rinden homenaje a la tradición gastronómica española. Infusionamos lentamente leche entera y aceite de oliva virgen extra con dados de jamón ibérico de cebo, logrando una bechamel untuosa envuelta en un rebozado artesanal dorado y crujiente. Sabrosas, equilibradas y aromáticas.",
      ca: "Les nostres croquetes insígnia de Pernil Ibèric reten homenatge a la tradició gastronòmica més noble. Infusionem lentament llet sencera i oli d'oliva verge extra amb daus de pernil ibèric seleccionat, aconseguint una beixamel untuosa embolcallada en un arrebossat artesanal cruixent i daurat."
    },
    price500g: 12,
    price1kg: 20,
    pairing: {
      en: "Pairs elegantly with a crisp Cava Brut Nature, dry Sherry, or a medium-bodied Tempranillo.",
      es: "Marida a la perfección con un Cava Brut Nature frío, Fino de Jerez o un vino Tempranillo equilibrado.",
      ca: "Marida a la perfecció amb un Cava Brut Nature ben fresc, vi blanc sec o un vi negre jove."
    },
    seo: {
      title: {
        en: "Handcrafted Iberian Ham Croquettes (Jamón Ibérico)",
        es: "Croquetas de Jamón Ibérico Gourmet Artesanales",
        ca: "Croquetes de Pernil Ibèric Artesanes Gourmet"
      },
      description: {
        en: "Order gourmet Iberian Ham Croquettes in Barcelona. Handcrafted with 50% breed cured Iberian ham, creamy béchamel, and golden crunch for HORECA and fine dining.",
        es: "Comprar croquetas de jamón ibérico artesanas en Barcelona. Elaboradas con jamón de cebo ibérico y bechamel sedosa para hostelería y eventos gourmet.",
        ca: "Compra croquetes de pernil ibèric artesanes a Barcelona. Fetes amb pernil de cebo ibèric i beixamel cremosa per a restauració i càtering selecte."
      },
      keywords: {
        en: "iberian ham croquettes, croquetas de jamon iberico, gourmet croquettes barcelona, spanish tapas horeca",
        es: "croquetas de jamon iberico barcelona, croquetas gourmet artesanas, croqueteria barcelona, tapas horeca",
        ca: "croquetes de pernil iberic barcelona, croquetes gourmet artesanes, croquetes per a restaurants"
      }
    }
  },
  {
    id: 2,
    spanishName: "Croquetas de Boletus Edulis",
    name: {
      en: "Boletus Edulis Croquettes",
      es: "Croquetas de Boletus Edulis",
      ca: "Croquetes de Boletus Edulis"
    },
    tagline: {
      en: "Wild & Velvety",
      es: "Silvestre y Aterciopelada",
      ca: "Silvestre i Vellutada"
    },
    slugs: {
      en: "boletus-edulis-croquettes",
      es: "croquetas-de-boletus-edulis",
      ca: "croquetes-de-boletus-edulis"
    },
    aliases: ["boletus", "croquetas-boletus-edulis", "ceps", "mushroom-croquettes"],
    image: "/assets/flavours/croquetas-boletus-edulis-kasa-saffron.webp",
    description: {
      en: "Premium Boletus edulis mushrooms blended into a creamy béchamel for a rich, earthy flavour.",
      es: "Selectas setas Boletus edulis integradas en una cremosa bechamel con un intenso sabor a bosque.",
      ca: "Selectes bolets Boletus edulis integrats en una cremosa beixamel amb un intens sabor de bosc."
    },
    longDescription: {
      en: "Wild wild-foraged Boletus edulis mushrooms are gently sautéed with sweet shallots and blended into an opulent, velvety béchamel. Each croquette delivers the deep, forest-rich fragrance of autumnal ceps, accented by subtle roasted garlic and wrapped in a delicate crunchy shell.",
      es: "Selectos hongos silvestres Boletus edulis salteados con chalota y mezclados con una opulenta bechamel. Cada croqueta desprende el profundo aroma del bosque otoñal, con sutiles notas de ajo asado y un rebozado crujiente y ligero.",
      ca: "Bolets silvestres Boletus edulis saltats suaument i integrats en una beixamel opulenta i sedosa. Cada croqueta desprèn la profunda aroma dels boscos humits, acompanyada d'una crosta daurada impecable."
    },
    price500g: 12,
    price1kg: 20,
    pairing: {
      en: "Exceptional alongside aged Chardonnay, Pinot Noir, or oak-matured Rioja Reserva.",
      es: "Excepcional maridaje con Chardonnay fermentado en barrica, Pinot Noir o un Rioja Reserva.",
      ca: "Harmonitza perfectament amb Chardonnay amb criança, Pinot Noir o un vi negre amb cos."
    },
    seo: {
      title: {
        en: "Gourmet Boletus Edulis (Wild Mushroom) Croquettes",
        es: "Croquetas de Boletus Edulis Gourmet Artesanales",
        ca: "Croquetes de Boletus Edulis (Ceps) Gourmet"
      },
      description: {
        en: "Wild Boletus edulis mushroom croquettes crafted with aromatic forest ceps and rich béchamel. Ideal for vegetarian menus and high-end tapas in Barcelona.",
        es: "Croquetas de setas Boletus edulis elaboradas con ceps aromáticos y bechamel cremosa. Croquetas vegetarianas gourmet para hostelería en Barcelona.",
        ca: "Croquetes de bolets silvestres Boletus edulis fetes amb ceps seleccionats i beixamel cremosa. Ideals per a menús gastronòmics i restauració."
      },
      keywords: {
        en: "boletus edulis croquettes, mushroom croquettes, wild ceps croquetas, gourmet vegetarian tapas",
        es: "croquetas de boletus edulis, croquetas de setas gourmet, croquetas de ceps barcelona",
        ca: "croquetes de boletus, croquetes de ceps barcelona, croquetes de bolets artesanes"
      }
    }
  },
  {
    id: 3,
    spanishName: "Croquetas de Bacalao",
    name: {
      en: "Salt Cod Croquettes",
      es: "Croquetas de Bacalao",
      ca: "Croquetes de Bacallà"
    },
    tagline: {
      en: "A Coastal Heritage",
      es: "Herencia Costera",
      ca: "Herència Costanera"
    },
    slugs: {
      en: "salt-cod-croquettes",
      es: "croquetas-de-bacalao",
      ca: "croquetes-de-bacalla"
    },
    aliases: ["bacalao", "croquetas-bacalao", "bacalla", "cod-croquettes"],
    image: "/assets/flavours/croquetas-bacalao-puerro-tomate-seco-kasa-saffron.webp",
    description: {
      en: "Delicate salt cod mixed into a creamy béchamel, coated in a light and crunchy golden crust.",
      es: "Delicado bacalao incorporado a una suave bechamel y recubierto con un ligero rebozado crujiente.",
      ca: "Delicat bacallà incorporat a una suau beixamel i recobert amb un lleuger arrebossat cruixent."
    },
    longDescription: {
      en: "A timeless Mediterranean classic reborn with contemporary finesse. We use prime salted cod, desalinated to perfection, shredded into tender flakes and cooked with caramelized leeks and sun-dried tomatoes into an airy béchamel. Clean sea minerality with a whisper of garlic and fragrant parsley.",
      es: "Un tributo a la costa mediterránea. Utilizamos lomos de bacalao desalados al punto óptimo, desmigados con puerro pochado y tomate seco, integrados en una bechamel aérea. Sabor marítimo puro, con sutiles recuerdos a ajo y perejil fresco.",
      ca: "Un clàssic de la nostra costa reinventat amb elegància. Loms de bacallà dessalats amb precisió, barrejats amb porro confitat i tomàquet sec en una beixamel lleugera i aromàtica."
    },
    price500g: 12,
    price1kg: 20,
    pairing: {
      en: "Perfect with an Albariño from Rías Baixas, crisp Verdejo, or Txakoli.",
      es: "Armoniza a la perfección con un Albariño de las Rías Baixas, Verdejo fresco o Txakoli.",
      ca: "Harmonitza a la perfecció amb un vi blanc Albariño, Verdejo fresc o un cava jove."
    },
    seo: {
      title: {
        en: "Traditional Salt Cod Croquettes (Croquetas de Bacalao)",
        es: "Croquetas de Bacalao Tradicionales Artesanas",
        ca: "Croquetes de Bacallà Tradicionals Gourmet"
      },
      description: {
        en: "Authentic Mediterranean salt cod croquettes made with desalinated cod loins, leeks, and velvety béchamel. Golden, crunchy, and crafted in Barcelona.",
        es: "Croquetas de bacalao artesanales en Barcelona. Elaboradas con bacalao de primera calidad, puerro pochado y rebozado extracrujiente para catering y HORECA.",
        ca: "Croquetes de bacallà artesanes a Barcelona. Fetes amb bacallà autèntic i beixamel suau per a càtering i cartes de restaurants."
      },
      keywords: {
        en: "salt cod croquettes, croquetas de bacalao, spanish cod tapas, seafood croquettes barcelona",
        es: "croquetas de bacalao barcelona, croquetas de pescado artesanas, comprar croquetas bacalao",
        ca: "croquetes de bacalla barcelona, croquetes de peix tradicionals, croquetes catalanes"
      }
    }
  },
  {
    id: 4,
    spanishName: "Croquetas de Pollo Rustido",
    name: {
      en: "Roast Chicken Croquettes",
      es: "Croquetas de Pollo Rustido",
      ca: "Croquetes de Pollastre Rostit"
    },
    tagline: {
      en: "Infused with Elegance",
      es: "Infundida con Elegancia",
      ca: "Infundida amb Elegància"
    },
    slugs: {
      en: "roast-chicken-croquettes",
      es: "croquetas-de-pollo-rustido",
      ca: "croquetes-de-pollastre-rostit"
    },
    aliases: ["pollo", "croquetas-pollo-rustido", "pollastre", "chicken-croquettes", "pollo-rustido"],
    image: "/assets/flavours/croquetas-pollo-rustico-kasa-saffron.webp",
    description: {
      en: "Tender roasted chicken combined with a velvety béchamel and finished with a crisp golden coating.",
      es: "Tierno pollo rustido combinado con una cremosa bechamel y un crujiente acabado dorado.",
      ca: "Tendre pollastre rostit combinat amb una cremosa beixamel i un cruixent acabat daurat."
    },
    longDescription: {
      en: "Capturing the comforting warmth of Catalan Sunday roasts ('Pollastre a la Catalana'). Free-range chicken is slowly braised with herbs, white wine, and caramelized onions until fall-apart tender. The deglazed roasting juices enrich our signature béchamel, creating an intensely comforting taste of home.",
      es: "Inspiradas en el tradicional asado dominical. Pollo campero dorado a fuego lento con hierbas aromáticas, vino blanco y cebolla pochada. Los jugos concentrados del rustido se funden en nuestra bechamel para un sabor reconfortante y lleno de matices.",
      ca: "Inspirades en el tradicional pollastre rostit de diumenge. Carn tendra brasejada a foc lent amb herbes de muntanya, vi blanc i ceba confitada, oferint una textura melosa inconfusible."
    },
    price500g: 12,
    price1kg: 20,
    pairing: {
      en: "Complements cold craft Pilsner, Garnacha Blanca, or an unwooded Garnacha / Mencía.",
      es: "Ideal con cerveza rubia artesanal, Garnacha Blanca fresca o un vino tinto joven de Mencía.",
      ca: "Maridatge ideal amb cervesa artesana, Garnatxa Blanca o un vi negre lleuger."
    },
    seo: {
      title: {
        en: "Catalan Roast Chicken Croquettes (Pollo Rustido)",
        es: "Croquetas de Pollo Rustido Artesanales Barcelona",
        ca: "Croquetes de Pollastre Rostit Tradicionals"
      },
      description: {
        en: "Handmade roast chicken croquettes infused with natural braising jus and fine herbs. Golden, crunchy, and savory for events and gastronomy in Barcelona.",
        es: "Croquetas de pollo rustido artesanas. Sabor casero concentrado con jugo natural de asado para restaurantes, hoteles y catering en Barcelona.",
        ca: "Croquetes de pollastre rostit a l'estil català. Elaborades artesanalment amb el millor rostit per a cartes d'alta gastronomia."
      },
      keywords: {
        en: "roast chicken croquettes, croquetas de pollo rustido, catalan chicken croquettes, gourmet tapas",
        es: "croquetas de pollo rustido barcelona, croquetas de pollo caseras gourmet, croqueteria horeca",
        ca: "croquetes de pollastre rostit barcelona, croquetes artesanes pollastre"
      }
    }
  },
  {
    id: 5,
    spanishName: "Croquetas de Queso Azul",
    name: {
      en: "Blue Cheese Croquettes",
      es: "Croquetas de Queso Azul",
      ca: "Croquetes de Formatge Blau"
    },
    tagline: {
      en: "Bold & Indulgent",
      es: "Audaz e Indulgente",
      ca: "Audaç i Indulgent"
    },
    slugs: {
      en: "blue-cheese-croquettes",
      es: "croquetas-de-queso-azul",
      ca: "croquetes-de-formatge-blau"
    },
    aliases: ["queso", "queso-azul", "croquetas-queso-azul", "formatge-blau", "blue-cheese"],
    image: "/assets/flavours/croquetas-queso-azul-nueces-kasa-saffron.webp",
    description: {
      en: "Rich blue cheese folded into a smooth, creamy béchamel with a perfectly crisp golden coating.",
      es: "Intenso queso azul integrado en una suave bechamel, con un irresistible rebozado crujiente.",
      ca: "Intens formatge blau integrat en una suau beixamel amb un irresistible arrebossat cruixent."
    },
    longDescription: {
      en: "An audacious creation crafted for gourmet cheese lovers. Artisanal blue cheese matured with Penicillium roqueforti provides a sharp, piquant tang, softened into lush harmony by butter-rich béchamel and toasted California walnuts. Crisp on the outside, molten and bold inside.",
      es: "Una propuesta con personalidad para los apasionados del queso. Queso azul curado con notas picantes y mantecosas, equilibrado con suavidad en una bechamel aterciopelada y toques de nueces tostadas. Crujiente por fuera y fundente en el corazón.",
      ca: "Una creació audaç pensada per als amants del formatge selecte. Formatge blau de caràcter intens, equilibrat magistralment amb una beixamel untuosa i matisos de fruita seca."
    },
    price500g: 12,
    price1kg: 20,
    pairing: {
      en: "Superb with sweet dessert wines (Moscatel, Pedro Ximénez) or full-bodied Priorat reds.",
      es: "Magnífico acompañamiento con vinos dulces (Pedro Ximénez, Moscatel) o un potente tinto del Priorat.",
      ca: "Magnífic acompanyament amb vi dolç Moscatell o un vi negre potent del Priorat."
    },
    seo: {
      title: {
        en: "Gourmet Blue Cheese Croquettes (Croquetas de Queso Azul)",
        es: "Croquetas de Queso Azul Gourmet Artesanales",
        ca: "Croquetes de Formatge Blau Artesanes"
      },
      description: {
        en: "Indulgent Spanish Blue Cheese Croquettes with a molten, creamy center and crunchy exterior. Perfect for tapas platters and wine bars in Barcelona.",
        es: "Croquetas de queso azul artesanas elaboradas con queso madurado de intenso sabor. Ideales para vinotecas, caterings y bares de tapas en Barcelona.",
        ca: "Croquetes de formatge blau gourmet. Sabor intens i textura fundent per a amants del formatge a Barcelona."
      },
      keywords: {
        en: "blue cheese croquettes, croquetas de queso azul, gourmet cheese croquettes barcelona, tapas catering",
        es: "croquetas de queso azul barcelona, croquetas gourmet queso, tapas para bares barcelona",
        ca: "croquetes de formatge blau barcelona, croquetes gourmet formatge"
      }
    }
  },
  {
    id: 6,
    spanishName: "Croquetas de Espinaca, Queso Edam y Tomate Seco",
    name: {
      en: "Spinach, Edam Cheese & Sun-Dried Tomato Croquettes",
      es: "Croquetas de Espinaca, Queso Edam y Tomate Seco",
      ca: "Croquetes d'Espinacs, Formatge Edam i Tomàquet Sec"
    },
    tagline: {
      en: "Clean & Crispy",
      es: "Limpio y Crujiente",
      ca: "Net i Cruixent"
    },
    slugs: {
      en: "spinach-edam-cheese-sun-dried-tomato-croquettes",
      es: "croquetas-de-espinaca-queso-edam-y-tomate-seco",
      ca: "croquetes-espinacs-formatge-edam-tomaquet-sec"
    },
    aliases: ["espinacas", "espinaca", "croquetas-espinacas", "spinach", "spinach-croquettes"],
    image: "/assets/flavours/croquetas-espinacas-tomate-seco-queso-emmental-kasa-saffron.webp",
    description: {
      en: "Fresh spinach, creamy Edam cheese and sun-dried tomatoes blended into a rich béchamel with a crispy finish.",
      es: "Espinacas frescas, queso Edam y tomate seco unidos en una cremosa bechamel con un crujiente rebozado.",
      ca: "Espinacs frescos, formatge Edam i tomàquet sec units en una cremosa beixamel amb un cruixent arrebossat."
    },
    longDescription: {
      en: "Vibrant garden spinach leaves blanched and chopped with mellow, creamy Edam cheese and Mediterranean sun-ripened dried tomatoes. A vivid emerald bechamel that balances savoury sweetness, fresh mineral greens, and cheese richness in every crispy bite.",
      es: "Hojas de espinacas frescas tiernas salteadas con queso Edam suave y tomates deshidratados al sol del Mediterráneo. Una bechamel cremosa y vegetal donde el dulzor del tomate seco y la fundición del queso crean una armonía irresistible.",
      ca: "Espinacs frescos combinats amb formatge Edam suau i tomàquet assecat al sol mediterrani. Una delícia vegetariana d'alta cuina que equilibra frescor, cremositat i sabor vibrant."
    },
    price500g: 12,
    price1kg: 20,
    pairing: {
      en: "Delightful alongside Sauvignon Blanc, Rosé Cava, or a fruity Pinot Grigio.",
      es: "Deliciosa con Sauvignon Blanc aromático, Cava Rosado o un vino rosado de Provenza.",
      ca: "Deliciosa combinació amb Sauvignon Blanc fresc o un Cava Rosat elegant."
    },
    seo: {
      title: {
        en: "Gourmet Spinach, Edam Cheese & Sun-Dried Tomato Croquettes",
        es: "Croquetas de Espinacas, Queso Edam y Tomate Seco",
        ca: "Croquetes d'Espinacs, Formatge Edam i Tomàquet Sec"
      },
      description: {
        en: "Handcrafted vegetarian croquettes with fresh spinach, mild Edam cheese, and sun-dried tomatoes. Golden crisp and creamy, made in Barcelona for HORECA.",
        es: "Croquetas vegetarianas gourmet de espinacas frescas, queso Edam y tomate seco. Perfectas para catering y cartas vegetarianas en Barcelona.",
        ca: "Croquetes vegetarianes gourmet d'espinacs, formatge Edam i tomàquet sec a Barcelona. Textura cremosa i sabor fresc mediterrani."
      },
      keywords: {
        en: "spinach croquettes, croquetas de espinacas, vegetarian gourmet croquettes, edam cheese sun dried tomato tapas",
        es: "croquetas de espinacas gourmet barcelona, croquetas vegetarianas horeca, comprar croquetas espinaca",
        ca: "croquetes d espinacs barcelona, croquetes vegetarianes gourmet"
      }
    }
  },
  {
    id: 7,
    spanishName: "Croquetas de Cocido",
    name: {
      en: "Traditional Spanish Stew Croquettes",
      es: "Croquetas de Cocido",
      ca: "Croquetes de Carn d'Olla"
    },
    tagline: {
      en: "Rich & Deep",
      es: "Rico y Profundo",
      ca: "Ric i Profund"
    },
    slugs: {
      en: "traditional-spanish-stew-croquettes",
      es: "croquetas-de-cocido",
      ca: "croquetes-de-carn-dolla"
    },
    aliases: ["cocido", "carn-d-olla", "croquetas-cocido", "stew-croquettes"],
    image: "/assets/flavours/croquetas-cocido-kasa-saffron.webp",
    description: {
      en: "A comforting blend of slow-cooked meats in a creamy béchamel with a deliciously crispy crust.",
      es: "Carnes de cocido cocinadas lentamente, mezcladas con una cremosa bechamel y un rebozado dorado.",
      ca: "Carns cuinades lentament, barrejades amb una cremosa beixamel i un arrebossat daurat i cruixent."
    },
    longDescription: {
      en: "The culinary soul of Iberian grandmothers' kitchens. We simmer beef shank, free-range chicken, pork loin, and Iberian ham with garbanzo beans, sweet carrots, and leeks for over seven hours. The fall-apart meats and gelatin-rich broth yield a béchamel with unmatched depth and nostalgic comfort.",
      es: "La esencia del puchero tradicional. Cocinamos a fuego lento durante horas carne de ternera, pollo de corral, cerdo y jamón ibérico junto con garbanzos tiernos y hortalizas frescas. Una bechamel untuosa, gelatinosa y cargada de sabor auténtico.",
      ca: "L'autèntic sabor de l'escudella i carn d'olla tradicional. Vedella, pollastre, porc i pernil ibèric confitats lentament durant hores amb cigrons i verdures d'horta per crear una beixamel melosa i reconfortant."
    },
    price500g: 12,
    price1kg: 20,
    pairing: {
      en: "Pairs naturally with robust Spanish reds like Ribera del Duero Crianza or Priorat.",
      es: "Maridaje sublime con tintos con cuerpo como Ribera del Duero Crianza o Toro.",
      ca: "Maridatge sublim amb vins negres de caràcter com Ribera del Duero o Montsant."
    },
    seo: {
      title: {
        en: "Authentic Spanish Stew Croquettes (Croquetas de Cocido)",
        es: "Croquetas de Cocido Tradicionales Artesanas",
        ca: "Croquetes de Carn d'Olla / Escudella Artesanes"
      },
      description: {
        en: "Traditional Spanish Cocido stew croquettes with 7-hour slow-cooked beef, chicken, and Iberian ham. Rich, hearty, and handcrafted in Barcelona for fine dining.",
        es: "Croquetas de cocido tradicionales elaboradas con carnes desmigadas y caldo concentrado a fuego lento. Croquetas gourmet caseras para HORECA en Barcelona.",
        ca: "Croquetes de carn d'olla artesanes a Barcelona. El sabor més autèntic de la cuina tradicional amb carns confitades a foc lent."
      },
      keywords: {
        en: "stew croquettes, croquetas de cocido, carn d olla croquetes, traditional spanish tapas barcelona",
        es: "croquetas de cocido barcelona, croquetas caseras de puchero, croqueteria artesana barcelona",
        ca: "croquetes de carn d olla barcelona, croquetes d escudella tradicionals"
      }
    }
  },
  {
    id: 8,
    spanishName: "Croquetas de Rape y Gambas",
    name: {
      en: "Monkfish & Shrimp Croquettes",
      es: "Croquetas de Rape y Gambas",
      ca: "Croquetes de Rap i Gambes"
    },
    tagline: {
      en: "Zesty Tapas Sensation",
      es: "Sensación Vibrante de Tapas",
      ca: "Sensació Vibrant de Tapes"
    },
    slugs: {
      en: "monkfish-and-shrimp-croquettes",
      es: "croquetas-de-rape-y-gambas",
      ca: "croquetes-de-rap-i-gambes"
    },
    aliases: ["rape", "rape-gambas", "croquetas-rape-gambas", "rap-i-gambes", "monkfish-shrimp"],
    image: "/assets/flavours/croquetas-rape-gamba-kasa-saffron.webp",
    description: {
      en: "Tender monkfish and succulent shrimp blended into a creamy béchamel and coated in a crispy golden breadcrumb.",
      es: "Delicado rape y jugosas gambas mezclados con una cremosa bechamel y un crujiente rebozado dorado.",
      ca: "Delicat rap i sucoses gambes barrejats amb una cremosa beixamel i un cruixent arrebossat daurat."
    },
    longDescription: {
      en: "A celebration of seafood luxury from the Mediterranean coast. Succulent wild monkfish tail and tender Mediterranean shrimp are sautéed with garlic and deglazed with shellfish fumet. We fold the seafood into an ethereal bechamel enriched with roasted shrimp oil and aromatic spices for a burst of maritime elegance.",
      es: "Un homenaje a los mejores mariscos de la lonja mediterránea. Lomo tierno de rape y gambas jugosas salteadas al ajillo con un toque de reducción de marisco. Una bechamel cremosa con intenso fondo marinero envuelta en una costra dorada y crujiente.",
      ca: "Una oda als sabors mariners més fins de la nostra costa. Rap tendre i gambes sucoses saltades amb all i fons de marisc concentrat, en una beixamel sedosa que delecta els paladars més exigents."
    },
    price500g: 12,
    price1kg: 20,
    pairing: {
      en: "Exquisite paired with chilled Godello, Cava Gran Reserva, or French Chablis.",
      es: "Exquisito con vino blanco Godello de Valdeorras, Cava Gran Reserva o Chablis mineral.",
      ca: "Exquisit acompanyament amb Godello fresc, Cava Gran Reserva o vi blanc afruitat."
    },
    seo: {
      title: {
        en: "Gourmet Monkfish & Shrimp Croquettes (Rape y Gambas)",
        es: "Croquetas de Rape y Gambas Gourmet Artesanas",
        ca: "Croquetes de Rap i Gambes Artesanes de Barcelona"
      },
      description: {
        en: "Handmade Monkfish & Shrimp Croquettes with wild seafood, concentrated shrimp bisque, and crispy panko. Premium Mediterranean tapas in Barcelona.",
        es: "Croquetas de rape y gambas artesanales elaboradas con marisco fresco y bechamel sedosa. Alta cocina en croquetas para restaurantes y caterings en Barcelona.",
        ca: "Croquetes de rap i gambes gourmet a Barcelona. Marisc seleccionat i arrebossat cruixent per a cartes gastronòmiques d'alta qualitat."
      },
      keywords: {
        en: "monkfish shrimp croquettes, croquetas de rape y gambas, seafood tapas barcelona, gourmet croquettes",
        es: "croquetas de rape y gambas barcelona, croquetas de marisco gourmet, comprar croquetas de marisco",
        ca: "croquetes de rap i gambes barcelona, croquetes de marisc artesanes"
      }
    }
  }
];

/* ─── Allergen Data according to ASPB Table ─── */
export const ALLERGEN_DATA = [
  PEREJIL_ALLERGENS,
  CHORIZO_ALLERGENS,
  {
    keywords: ['cod', 'bacalao', 'bacallà'],
    contains: {
      es: ['Gluten (trigo)', 'Leche', 'Pescado (bacalao)'],
      ca: ['Gluten (blat)', 'Llet', 'Peix (bacallà)'],
      en: ['Gluten (wheat)', 'Milk', 'Fish (cod)'],
    },
    traces: {
      es: ['Crustáceos', 'Apio', 'Sulfitos', 'Moluscos'],
      ca: ['Crustacis', 'Api', 'Sulfits', 'Mol·luscs'],
      en: ['Crustaceans', 'Celery', 'Sulphites', 'Molluscs'],
    },
  },
  {
    keywords: ['boletus', 'mushroom', 'cep', 'mush'],
    contains: {
      es: ['Gluten (trigo)', 'Leche'],
      ca: ['Gluten (blat)', 'Llet'],
      en: ['Gluten (wheat)', 'Milk'],
    },
    traces: {
      es: ['Crustáceos', 'Pescado', 'Apio', 'Sulfitos', 'Moluscos'],
      ca: ['Crustacis', 'Peix', 'Api', 'Sulfits', 'Mol·luscs'],
      en: ['Crustaceans', 'Fish', 'Celery', 'Sulphites', 'Molluscs'],
    },
  },
  {
    keywords: ['chicken', 'pollo', 'pollastre'],
    contains: {
      es: ['Gluten (trigo)', 'Leche'],
      ca: ['Gluten (blat)', 'Llet'],
      en: ['Gluten (wheat)', 'Milk'],
    },
    traces: {
      es: ['Crustáceos', 'Pescado', 'Apio', 'Sulfitos', 'Moluscos'],
      ca: ['Crustacis', 'Peix', 'Api', 'Sulfits', 'Mol·luscs'],
      en: ['Crustaceans', 'Fish', 'Celery', 'Sulphites', 'Molluscs'],
    },
  },
  {
    keywords: ['cocido', "carn d'olla", 'stew'],
    contains: {
      es: ['Gluten (trigo)', 'Leche'],
      ca: ['Gluten (blat)', 'Llet'],
      en: ['Gluten (wheat)', 'Milk'],
    },
    traces: {
      es: ['Soja', 'Mostaza', 'Crustáceos', 'Pescado', 'Apio', 'Sulfitos', 'Moluscos'],
      ca: ['Soja', 'Mostassa', 'Crustacis', 'Peix', 'Api', 'Sulfits', 'Mol·luscs'],
      en: ['Soy', 'Mustard', 'Crustaceans', 'Fish', 'Celery', 'Sulphites', 'Molluscs'],
    },
  },
  {
    keywords: ['monkfish', 'prawn', 'shrimp', 'rape', 'gamba', 'rap', 'gambes'],
    contains: {
      es: ['Gluten (trigo)', 'Leche', 'Pescado (rape)', 'Crustáceos (gamba, camarón)', 'Sulfitos'],
      ca: ['Gluten (blat)', 'Llet', 'Peix (rap)', 'Crustacis (gamba, gambeta)', 'Sulfits'],
      en: ['Gluten (wheat)', 'Milk', 'Fish (monkfish)', 'Crustaceans (shrimp, small shrimp)', 'Sulphites'],
    },
    traces: {
      es: ['Apio', 'Moluscos'],
      ca: ['Api', 'Mol·luscs'],
      en: ['Celery', 'Molluscs'],
    },
  },
  {
    keywords: ['jamón', 'jamon', 'ham', 'ibérico', 'iberico', 'pernil'],
    contains: {
      es: ['Gluten (trigo)', 'Leche'],
      ca: ['Gluten (blat)', 'Llet'],
      en: ['Gluten (wheat)', 'Milk'],
    },
    traces: {
      es: ['Crustáceos', 'Pescado', 'Apio', 'Sulfitos', 'Moluscos'],
      ca: ['Crustacis', 'Peix', 'Api', 'Sulfits', 'Mol·luscs'],
      en: ['Crustaceans', 'Fish', 'Celery', 'Sulphites', 'Molluscs'],
    },
  },
  {
    keywords: ['blue cheese', 'queso azul', 'formatge blau', 'cabrales', 'roquefort'],
    contains: {
      es: ['Gluten (trigo)', 'Leche'],
      ca: ['Gluten (blat)', 'Llet'],
      en: ['Gluten (wheat)', 'Milk'],
    },
    traces: {
      es: ['Crustáceos', 'Pescado', 'Apio', 'Sulfitos', 'Moluscos'],
      ca: ['Crustacis', 'Peix', 'Api', 'Sulfits', 'Mol·luscs'],
      en: ['Crustaceans', 'Fish', 'Celery', 'Sulphites', 'Molluscs'],
    },
  },
  {
    keywords: ['spinach', 'espinaca', 'espinac', 'edam'],
    contains: {
      es: ['Gluten (trigo)', 'Leche'],
      ca: ['Gluten (blat)', 'Llet'],
      en: ['Gluten (wheat)', 'Milk'],
    },
    traces: {
      es: ['Crustáceos', 'Pescado', 'Apio', 'Sulfitos', 'Moluscos'],
      ca: ['Crustacis', 'Peix', 'Api', 'Sulfits', 'Mol·luscs'],
      en: ['Crustaceans', 'Fish', 'Celery', 'Sulphites', 'Molluscs'],
    },
  },
];

/* ─── Preparation, Conservation & Pack Quantity ─── */
export const PREP_DATA = {
  prep: {
    en: 'Fry directly from frozen in abundant oil preheated to 180 ºC for 4-5 minutes until thoroughly cooked and crispy. Do not consume without cooking.',
    es: 'Freír directamente congeladas en abundante aceite precalentado a 180 °C durante 4-5 minutos, hasta que estén completamente cocinadas y crujientes. No consumir sin cocinar.',
    ca: 'Fregir directament congelades en oli abundant preescalfat a 180 °C durant 4-5 minuts, fins que estiguin completament cuites i cruixents. No consumir sense cuinar.',
  },
  cons: {
    en: 'Store at -18 ºC or lower. Once thawed, keep refrigerated between 0 and 4 ºC, do not refreeze, cook and consume within 48 h.',
    es: 'Conservar a -18 °C o inferior. Una vez descongelado, conservar refrigerado entre 0 y 4 °C, no volver a congelar, cocinar y consumir en un máximo de 48 h.',
    ca: 'Conservar a -18 °C o inferior. Un cop descongelat, conservar refrigerat entre 0 i 4 °C, no tornar a congelar, cuinar i consumir en un màxim de 48 h.',
  },
  qty: {
    '500g': {
      en: 'Approx. 15 pieces / units (500 g net weight)',
      es: 'Aproximadamente 15 unidades (500 g peso neto)',
      ca: 'Aproximadament 15 unitats (500 g pes net)',
    },
    '1kg': {
      en: 'Approx. 30 pieces / units (1 kg net weight)',
      es: 'Aproximadamente 30 unidades (1 kg peso neto)',
      ca: 'Aproximadament 30 unitats (1 kg pes net)',
    },
  },
};

/* ─── Certified Full Ingredient Lists ─── */
export const INGREDIENTS_DATA = [
  PEREJIL_INGREDIENTS,
  CHORIZO_INGREDIENTS,
  {
    keywords: ['cod', 'bacalao', 'bacallà'],
    ingredients: {
      es: '<strong>Leche</strong>, <strong>bacalao</strong> (14%), cebolla, pan rallado (<strong>harina de trigo</strong>, agua, <strong>gluten de trigo</strong>, sal, aceite de oliva y levadura), <strong>harina de trigo</strong>, aceite de oliva virgen extra, encolante (<strong>harina de trigo</strong>, <strong>almidón de trigo</strong>, agua, espesante: E 412), <strong>mantequilla</strong>, sal, ajo y pimienta. Puede contener trazas de <strong>crustáceos</strong>, <strong>apio</strong>, <strong>sulfitos</strong> y <strong>moluscos</strong>.',
      ca: '<strong>Llet</strong>, <strong>bacallà</strong> (14%), ceba, pa ratllat (<strong>farina de blat</strong>, aigua, <strong>gluten de blat</strong>, sal, oli d\'oliva i llevat), <strong>farina de blat</strong>, oli d\'oliva verge extra, encolant (<strong>farina de blat</strong>, <strong>midó de blat</strong>, aigua, espessidor: E 412), <strong>mantega</strong>, sal, all i pebre. Pot contenir traces de <strong>crustacis</strong>, <strong>api</strong>, <strong>sulfits</strong> i <strong>mol·luscs</strong>.',
      en: '<strong>Milk</strong>, <strong>cod</strong> (14%), onion, breadcrumbs (<strong>wheat flour</strong>, water, <strong>wheat gluten</strong>, salt, olive oil and yeast), <strong>wheat flour</strong>, extra virgin olive oil, binder (<strong>wheat flour</strong>, <strong>wheat starch</strong>, water, thickener: E 412), <strong>butter</strong>, salt, garlic and pepper. May contain traces of <strong>crustaceans</strong>, <strong>celery</strong>, <strong>sulphites</strong> and <strong>molluscs</strong>.',
    },
  },
  {
    keywords: ['boletus', 'mushroom', 'cep', 'mush'],
    ingredients: {
      es: '<strong>Leche</strong>, boletus edulis (14%), cebolla, pan rallado (<strong>harina de trigo</strong>, agua, <strong>gluten de trigo</strong>, sal, aceite de oliva y levadura), <strong>harina de trigo</strong>, aceite de oliva virgen extra, encolante (<strong>harina de trigo</strong>, <strong>almidón de trigo</strong>, agua, espesante: E 412), <strong>mantequilla</strong>, sal, ajo, boletus edulis en polvo, gelificante vegetal y pimienta. Puede contener trazas de <strong>crustáceos</strong>, <strong>pescado</strong>, <strong>apio</strong>, <strong>sulfitos</strong> y <strong>moluscos</strong>.',
      ca: '<strong>Llet</strong>, boletus edulis (14%), ceba, pa ratllat (<strong>farina de blat</strong>, aigua, <strong>gluten de blat</strong>, sal, oli d\'oliva i llevat), <strong>farina de blat</strong>, oli d\'oliva verge extra, encolant (<strong>farina de blat</strong>, <strong>midó de blat</strong>, aigua, espessidor: E 412), <strong>mantega</strong>, sal, all, boletus edulis en pols, gelificant vegetal i pebre. Pot contenir traces de <strong>crustacis</strong>, <strong>peix</strong>, <strong>api</strong>, <strong>sulfits</strong> i <strong>mol·luscs</strong>.',
      en: '<strong>Milk</strong>, boletus edulis (14%), onion, breadcrumbs (<strong>wheat flour</strong>, water, <strong>wheat gluten</strong>, salt, olive oil and yeast), <strong>wheat flour</strong>, extra virgin olive oil, binder (<strong>wheat flour</strong>, <strong>wheat starch</strong>, water, thickener: E 412), <strong>butter</strong>, salt, garlic, boletus edulis powder, vegetable gelling agent and pepper. May contain traces of <strong>crustaceans</strong>, <strong>fish</strong>, <strong>celery</strong>, <strong>sulphites</strong> and <strong>molluscs</strong>.',
    },
  },
  {
    keywords: ['chicken', 'pollo', 'pollastre'],
    ingredients: {
      es: '<strong>Leche</strong>, pollo (22%) (agua, aceite de girasol, sal, dextrosa, almidón, vino, especias, aceite de oliva, extracto de levadura, corrector de acidez (ácido cítrico) y aroma natural), cebolla, pan rallado (<strong>harina de trigo</strong>, agua, <strong>gluten de trigo</strong>, sal, aceite de oliva y levadura), <strong>harina de trigo</strong>, aceite de oliva virgen extra, encolante (<strong>harina de trigo</strong>, <strong>almidón de trigo</strong>, agua, espesante: E 412), <strong>mantequilla</strong>, gelatina, sal, ajo y pimienta. Puede contener trazas de <strong>crustáceos</strong>, <strong>pescado</strong>, <strong>apio</strong>, <strong>sulfitos</strong> y <strong>moluscos</strong>.',
      ca: '<strong>Llet</strong>, pollastre (22%) (aigua, oli de gira-sol, sal, dextrosa, midó, vi, espècies, oli d\'oliva, extracte de llevat, corrector d\'acidesa (àcid cítric) i aroma natural), ceba, pa ratllat (<strong>farina de blat</strong>, aigua, <strong>gluten de blat</strong>, sal, oli d\'oliva i llevat), <strong>farina de blat</strong>, oli d\'oliva verge extra, encolant (<strong>farina de blat</strong>, <strong>midó de blat</strong>, aigua, espessidor: E 412), <strong>mantega</strong>, gelatina, sal, all i pebre. Pot contenir traces de <strong>crustacis</strong>, <strong>peix</strong>, <strong>api</strong>, <strong>sulfits</strong> i <strong>mol·luscs</strong>.',
      en: '<strong>Milk</strong>, chicken (22%) (water, sunflower oil, salt, dextrose, starch, wine, spices, olive oil, yeast extract, acidity regulator (citric acid) and natural flavoring), onion, breadcrumbs (<strong>wheat flour</strong>, water, <strong>wheat gluten</strong>, salt, olive oil and yeast), <strong>wheat flour</strong>, extra virgin olive oil, binder (<strong>wheat flour</strong>, <strong>wheat starch</strong>, water, thickener: E 412), <strong>butter</strong>, gelatin, salt, garlic and pepper. May contain traces of <strong>crustaceans</strong>, <strong>fish</strong>, <strong>celery</strong>, <strong>sulphites</strong> and <strong>molluscs</strong>.',
    },
  },
  {
    keywords: ['cocido', "carn d'olla", 'stew'],
    ingredients: {
      es: '<strong>Leche</strong>, ternera (5%), cerdo (3,5%), pollo (3%), paleta ibérica de cebo (2,7%) (sal, antioxidantes: E 331(iii) y E 301, conservador: E 250, azúcares y dextrosa), garbanzos (2,5%), col (2,2%), zanahoria (1%), puerro (0,3%), cebolla, pan rallado (<strong>harina de trigo</strong>, agua, <strong>gluten de trigo</strong>, sal, aceite de oliva y levadura), <strong>harina de trigo</strong>, aceite de oliva virgen extra, encolante (<strong>harina de trigo</strong>, <strong>almidón de trigo</strong>, agua, espesante: E 412), gelatina, ajo, sal y pimienta. Puede contener trazas de <strong>soja</strong>, <strong>mostaza</strong>, <strong>crustáceos</strong>, <strong>pescado</strong>, <strong>apio</strong>, <strong>sulfitos</strong> y <strong>moluscos</strong>.',
      ca: '<strong>Llet</strong>, vedella (5%), porc (3,5%), pollastre (3%), paleta ibèrica de cebo (2,7%) (sal, antioxidants: E 331(iii) i E 301, conservador: E 250, sucres i dextrosa), cigrons (2,5%), col (2,2%), pastanaga (1%), porro (0,3%), ceba, pa ratllat (<strong>farina de blat</strong>, aigua, <strong>gluten de blat</strong>, sal, oli d\'oliva i llevat), <strong>farina de blat</strong>, oli d\'oliva verge extra, encolant (<strong>farina de blat</strong>, <strong>midó de blat</strong>, aigua, espessidor: E 412), gelatina, all, sal i pebre. Pot contenir traces de <strong>soja</strong>, <strong>mostassa</strong>, <strong>crustacis</strong>, <strong>peix</strong>, <strong>api</strong>, <strong>sulfits</strong> i <strong>mol·luscs</strong>.',
      en: '<strong>Milk</strong>, beef (5%), pork (3.5%), chicken (3%), Iberian cebo shoulder ham (2.7%) (salt, antioxidants: E 331(iii) and E 301, preservative: E 250, sugars and dextrose), chickpeas (2.5%), cabbage (2.2%), carrot (1%), leek (0.3%), onion, breadcrumbs (<strong>wheat flour</strong>, water, <strong>wheat gluten</strong>, salt, olive oil and yeast), <strong>wheat flour</strong>, extra virgin olive oil, binder (<strong>wheat flour</strong>, <strong>wheat starch</strong>, water, thickener: E 412), gelatin, garlic, salt and pepper. May contain traces of <strong>soy</strong>, <strong>mustard</strong>, <strong>crustaceans</strong>, <strong>fish</strong>, <strong>celery</strong>, <strong>sulphites</strong> and <strong>molluscs</strong>.',
    },
  },
  {
    keywords: ['monkfish', 'prawn', 'shrimp', 'rape', 'gamba', 'rap', 'gambes'],
    ingredients: {
      es: '<strong>Leche</strong>, <strong>rape</strong> (12,5%), cebolla, pan rallado (<strong>harina de trigo</strong>, agua, <strong>gluten de trigo</strong>, sal, aceite de oliva y levadura), <strong>harina de trigo</strong>, encolante (<strong>harina de trigo</strong>, <strong>almidón de trigo</strong>, agua, espesante: E 412), aceite de oliva virgen extra, <strong>gamba</strong> (4,2%) (conservador: <strong>sulfitos</strong>), <strong>mantequilla</strong>, <strong>camarón</strong> (1,6%), sal, gelatina, ajo, extracto de <strong>gamba</strong> y pimienta. Puede contener trazas de <strong>apio</strong> y <strong>moluscos</strong>.',
      ca: '<strong>Llet</strong>, <strong>rap</strong> (12,5%), ceba, pa ratllat (<strong>farina de blat</strong>, aigua, <strong>gluten de blat</strong>, sal, oli d\'oliva i llevat), <strong>farina de blat</strong>, encolant (<strong>farina de blat</strong>, <strong>midó de blat</strong>, aigua, espessidor: E 412), oli d\'oliva verge extra, <strong>gamba</strong> (4,2%) (conservador: <strong>sulfits</strong>), <strong>mantega</strong>, <strong>gambeta</strong> (1,6%), sal, gelatina, all, extracte de <strong>gamba</strong> i pebre. Pot contenir traces d\'<strong>api</strong> i <strong>mol·luscs</strong>.',
      en: '<strong>Milk</strong>, <strong>monkfish</strong> (12.5%), onion, breadcrumbs (<strong>wheat flour</strong>, water, <strong>wheat gluten</strong>, salt, olive oil and yeast), <strong>wheat flour</strong>, binder (<strong>wheat flour</strong>, <strong>wheat starch</strong>, water, thickener: E 412), extra virgin olive oil, <strong>shrimp</strong> (4.2%) (preservative: <strong>sulphites</strong>), <strong>butter</strong>, <strong>small shrimp</strong> (1.6%), salt, gelatin, garlic, <strong>shrimp extract</strong> and pepper. May contain traces of <strong>celery</strong> and <strong>molluscs</strong>.',
    },
  },
  {
    keywords: ['jamón', 'jamon', 'ham', 'ibérico', 'iberico', 'pernil'],
    ingredients: {
      es: '<strong>Leche</strong>, jamón de cebo ibérico 50% raza ibérica (12%) (sal, conservadores: E 252 y E 250), cebolla, pan rallado (<strong>harina de trigo</strong>, agua, <strong>gluten de trigo</strong>, sal, aceite de oliva y levadura), <strong>harina de trigo</strong>, aceite de oliva virgen extra, encolante (<strong>harina de trigo</strong>, <strong>almidón de trigo</strong>, agua, espesante: E 412), gelatina, ajo, sal y pimienta. Puede contener trazas de <strong>crustáceos</strong>, <strong>pescado</strong>, <strong>apio</strong>, <strong>sulfitos</strong> y <strong>moluscos</strong>.',
      ca: '<strong>Llet</strong>, pernil de cebo ibèric 50% raça ibèrica (12%) (sal, conservadors: E 252 i E 250), ceba, pa ratllat (<strong>farina de blat</strong>, aigua, <strong>gluten de blat</strong>, sal, oli d\'oliva i llevat), <strong>farina de blat</strong>, oli d\'oliva verge extra, encolant (<strong>farina de blat</strong>, <strong>midó de blat</strong>, aigua, espessidor: E 412), gelatina, all, sal i pebre. Pot contenir traces de <strong>crustacis</strong>, <strong>peix</strong>, <strong>api</strong>, <strong>sulfits</strong> i <strong>mol·luscs</strong>.',
      en: '<strong>Milk</strong>, 50% Iberian breed cebo ham (12%) (salt, preservatives: E 252 and E 250), onion, breadcrumbs (<strong>wheat flour</strong>, water, <strong>wheat gluten</strong>, salt, olive oil and yeast), <strong>wheat flour</strong>, extra virgin olive oil, binder (<strong>wheat flour</strong>, <strong>wheat starch</strong>, water, thickener: E 412), gelatin, garlic, salt and pepper. May contain traces of <strong>crustaceans</strong>, <strong>fish</strong>, <strong>celery</strong>, <strong>sulphites</strong> and <strong>molluscs</strong>.',
    },
  },
  {
    keywords: ['blue cheese', 'queso azul', 'formatge blau', 'cabrales', 'roquefort'],
    ingredients: {
      es: '<strong>Leche</strong>, <strong>queso azul</strong> (15%) (<strong>leche</strong> de vaca pasteurizada, sal, cuajo microbiano, <strong>fermentos lácticos</strong> y cultivos de moho (Penicillium roqueforti)), cebolla, pan rallado (<strong>harina de trigo</strong>, agua, <strong>gluten de trigo</strong>, sal, aceite de oliva y levadura), <strong>harina de trigo</strong>, aceite de oliva virgen extra, encolante (<strong>harina de trigo</strong>, <strong>almidón de trigo</strong>, agua, espesante: E 412), <strong>mantequilla</strong>, sal, gelatina y pimienta. Puede contener trazas de <strong>crustáceos</strong>, <strong>pescado</strong>, <strong>apio</strong>, <strong>sulfitos</strong> y <strong>moluscos</strong>.',
      ca: '<strong>Llet</strong>, <strong>formatge blau</strong> (15%) (<strong>llet</strong> de vaca pasteuritzada, sal, quall microbià, <strong>ferments làctics</strong> i cultius de floridura (Penicillium roqueforti)), ceba, pa ratllat (<strong>farina de blat</strong>, aigua, <strong>gluten de blat</strong>, sal, oli d\'oliva i llevat), <strong>farina de blat</strong>, oli d\'oliva verge extra, encolant (<strong>farina de blat</strong>, <strong>midó de blat</strong>, aigua, espessidor: E 412), <strong>mantega</strong>, sal, gelatina i pebre. Pot contenir traces de <strong>crustacis</strong>, <strong>peix</strong>, <strong>api</strong>, <strong>sulfits</strong> i <strong>mol·luscs</strong>.',
      en: '<strong>Milk</strong>, <strong>blue cheese</strong> (15%) (pasteurized cow\'s <strong>milk</strong>, salt, microbial rennet, <strong>lactic ferments</strong> and mold cultures (Penicillium roqueforti)), onion, breadcrumbs (<strong>wheat flour</strong>, water, <strong>wheat gluten</strong>, salt, olive oil and yeast), <strong>wheat flour</strong>, extra virgin olive oil, binder (<strong>wheat flour</strong>, <strong>wheat starch</strong>, water, thickener: E 412), <strong>butter</strong>, salt, gelatin and pepper. May contain traces of <strong>crustaceans</strong>, <strong>fish</strong>, <strong>celery</strong>, <strong>sulphites</strong> and <strong>molluscs</strong>.',
    },
  },
  {
    keywords: ['spinach', 'espinaca', 'espinac', 'edam'],
    ingredients: {
      es: '<strong>Leche</strong> (54%), espinacas (21%), <strong>mantequilla</strong> (3%), tomate seco (2%) (antioxidantes: E 320 y E 321), pimentón, sal, reguladores de maduración (azúcar y dextrosa), estabilizador: E 451, especias, antioxidante: E 301 y conservador: E 252, cebolla, pan rallado (<strong>harina de trigo</strong>, agua, <strong>gluten de trigo</strong>, sal, aceite de oliva y levadura), <strong>harina de trigo</strong>, aceite de oliva virgen extra, encolante (<strong>harina de trigo</strong>, <strong>almidón de trigo</strong>, agua, espesante: E 412), <strong>queso Edam</strong> (6%) (<strong>leche</strong>, sal, <strong>fermentos lácticos</strong> y de maduración), gelatina, sal, ajo y pimienta. Puede contener trazas de <strong>crustáceos</strong>, <strong>pescado</strong>, <strong>apio</strong>, <strong>sulfitos</strong> y <strong>moluscos</strong>.',
      ca: '<strong>Llet</strong> (54%), espinacs (21%), <strong>mantega</strong> (3%), tomàquet sec (2%) (antioxidants: E 320 i E 321), pebre vermell, sal, reguladors de maduració (sucre i dextrosa), estabilitzador: E 451, espècies, antioxidant: E 301 i conservador: E 252, ceba, pa ratllat (<strong>farina de blat</strong>, aigua, <strong>gluten de blat</strong>, sal, oli d\'oliva i llevat), <strong>farina de blat</strong>, oli d\'oliva verge extra, encolant (<strong>farina de blat</strong>, <strong>midó de blat</strong>, aigua, espessidor: E 412), <strong>formatge Edam</strong> (6%) (<strong>llet</strong>, sal, <strong>ferments làctics</strong> i de maduració), gelatina, sal, all i pebre. Pot contenir traces de <strong>crustacis</strong>, <strong>peix</strong>, <strong>api</strong>, <strong>sulfits</strong> i <strong>mol·luscs</strong>.',
      en: '<strong>Milk</strong> (54%), spinach (21%), <strong>butter</strong> (3%), sun-dried tomato (2%) (antioxidants: E 320 and E 321), paprika, salt, ripening regulators (sugar and dextrose), stabilizer: E 451, spices, antioxidant: E 301 and preservative: E 252, onion, breadcrumbs (<strong>wheat flour</strong>, water, <strong>wheat gluten</strong>, salt, olive oil and yeast), <strong>wheat flour</strong>, extra virgin olive oil, binder (<strong>wheat flour</strong>, <strong>wheat starch</strong>, water, thickener: E 412), <strong>Edam cheese</strong> (6%) (<strong>milk</strong>, salt, <strong>lactic</strong> and ripening <strong>ferments</strong>), gelatin, salt, garlic and pepper. May contain traces of <strong>crustaceans</strong>, <strong>fish</strong>, <strong>celery</strong>, <strong>sulphites</strong> and <strong>molluscs</strong>.',
    },
  },
];

export function getIngredientsData(flavour) {
  if (!flavour) return null;
  const nameParts = [
    typeof flavour.name === 'object' && flavour.name !== null
      ? Object.values(flavour.name).join(' ')
      : (flavour.name || ''),
    flavour.spanishName || '',
    flavour.slugs ? Object.values(flavour.slugs).join(' ') : '',
  ].join(' ').toLowerCase();
  return INGREDIENTS_DATA.find((entry) =>
    entry.keywords.some((kw) => nameParts.includes(kw.toLowerCase()))
  ) || null;
}

export function getAllergenData(flavour) {
  if (!flavour) return null;
  const nameParts = [
    typeof flavour.name === 'object' && flavour.name !== null
      ? Object.values(flavour.name).join(' ')
      : (flavour.name || ''),
    flavour.spanishName || '',
    flavour.slugs ? Object.values(flavour.slugs).join(' ') : '',
  ].join(' ').toLowerCase();
  return ALLERGEN_DATA.find((entry) =>
    entry.keywords.some((kw) => nameParts.includes(kw.toLowerCase()))
  ) || null;
}

export function getAllergenKey(item) {
  if (!item) return 'default';
  const s = item.toLowerCase();
  if (s.includes('gluten') || s.includes('trigo') || s.includes('blat') || s.includes('wheat')) return 'gluten';
  if (s.includes('leche') || s.includes('milk') || s.includes('llet')) return 'milk';
  if (s.includes('pescado') || s.includes('fish') || s.includes('peix') || s.includes('bacalao') || s.includes('bacallà') || s.includes('cod') || s.includes('rape') || s.includes('rap') || s.includes('monkfish')) return 'fish';
  if (s.includes('crust') || s.includes('gamba') || s.includes('camarón') || s.includes('camaron') || s.includes('gambeta') || s.includes('shrimp') || s.includes('prawn')) return 'crustaceans';
  if (s.includes('sulfit') || s.includes('sulphit')) return 'sulphites';
  if (s.includes('soja') || s.includes('soy')) return 'soy';
  if (s.includes('mostaza') || s.includes('mostassa') || s.includes('mustard')) return 'mustard';
  if (s.includes('apio') || s.includes('api') || s.includes('celery')) return 'celery';
  if (s.includes('molusc') || s.includes('mol·lusc') || s.includes('mollusc')) return 'molluscs';
  return 'default';
}

export const ALLERGEN_SUBTITLES = {
  gluten: { en: 'Wheat based', es: 'A base de trigo', ca: 'A base de blat' },
  milk: { en: 'Dairy product', es: 'Producto lácteo', ca: 'Producte lacti' },
  fish: { en: 'Fish origin', es: 'Origen pescado', ca: 'Origen peix' },
  crustaceans: { en: 'Shellfish', es: 'Marisco', ca: 'Marisc' },
  sulphites: { en: 'Preservative', es: 'Conservante', ca: 'Conservant' },
  soy: { en: 'Plant based', es: 'Origen vegetal', ca: 'Origen vegetal' },
  mustard: { en: 'Condiment', es: 'Condimento', ca: 'Condiment' },
  celery: { en: 'Vegetable trace', es: 'Traza vegetal', ca: 'Traça vegetal' },
  molluscs: { en: 'Mollusc trace', es: 'Traza de molusco', ca: 'Traça de mol·lusc' },
  default: { en: 'Allergen item', es: 'Elemento alérgeno', ca: 'Element al·lèrgen' }
};

export function getAllergenSubtitle(key, lang) {
  const l = lang === 'cat' ? 'ca' : (lang || 'en');
  const obj = ALLERGEN_SUBTITLES[key] || ALLERGEN_SUBTITLES.default;
  return obj[l] || obj.en;
}

/** Resolves any slug or alias to a flavour and its matched language */
export function getFlavourBySlug(rawSlug) {
  if (!rawSlug) return null;
  const clean = decodeURIComponent(rawSlug).trim().toLowerCase();

  for (const flavour of FLAVOURS) {
    if (flavour.slugs) {
      if (flavour.slugs.en.toLowerCase() === clean) return { flavour, matchedLang: 'en' };
      if (flavour.slugs.es.toLowerCase() === clean) return { flavour, matchedLang: 'es' };
      if (flavour.slugs.ca.toLowerCase() === clean) return { flavour, matchedLang: 'cat' };
    }
    if (flavour.aliases && flavour.aliases.some(a => a.toLowerCase() === clean)) {
      return { flavour, matchedLang: null };
    }
    if (flavour.id.toString() === clean) {
      return { flavour, matchedLang: null };
    }
  }
  return null;
}

/** Get canonical slug for a flavour in a given language */
export function getFlavourSlug(flavour, lang) {
  if (!flavour) return '';
  const l = lang === 'cat' ? 'ca' : (lang === 'ca' ? 'ca' : (lang === 'es' ? 'es' : 'en'));
  if (flavour.slugs && flavour.slugs[l]) {
    return flavour.slugs[l];
  }
  return flavour.slugs?.en || flavour.aliases?.[0] || `flavour-${flavour.id}`;
}

