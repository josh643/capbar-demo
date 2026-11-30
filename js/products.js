/* The Cap Bar shop catalog: pre-made collection designs with set prices.
   Photos are the real showcase photos (images/showcase). Group shots and
   side/back-only duplicates are not listed as their own products.
   Prices are PROPOSED (caps $30, beanies $20) and need Marlon's OK before launch.
   Official Cap Bar Cap and the 901 Collection are listed as coming soon.
   Custom caps are quote-on-request (contact.html?topic=custom).
   Rebuild functions/_catalog.js after edits: node tools/build_catalog.mjs */

window.CAPBAR_SETTINGS = {
  businessName: "The Cap Bar",
  email: "capbarexperience@outlook.com",
  facebook: "https://www.facebook.com/people/The-Cap-Bar/61595176251150/",

  // Old demo-checkout ribbon. Leave false on shop-ready; the launch switch is
  // window.CAPBAR_SHOP.checkoutEnabled in js/shop-config.js (off by default).
  demoMode: false,

  currency: "USD",
};

window.CAPBAR_PRODUCTS = [
  {
    id: "official-cap-bar",
    name: "The Official Cap Bar Cap",
    collection: "The Official Cap Bar Cap",
    collectionId: "official-cap-bar",
    style: "cap",
    description: "Exclusive Cap Bar merchandise: our own embroidered The Cap Bar patch, only at The Cap Bar.",
    price: 30,
    image: "images/showcase/official-cap-bar-cap-black-gold-sm.webp",
    imageFull: "images/showcase/official-cap-bar-cap-black-gold.webp",
    comingSoon: true,
    colors: [
      { id: "official-cap-bar-cap-black-gold--default", name: "The Official Cap Bar Cap, black and gold", image: "images/showcase/official-cap-bar-cap-black-gold-sm.webp", imageFull: "images/showcase/official-cap-bar-cap-black-gold.webp", alt: "Black and gold two-tone cap with a round gold embroidered The Cap Bar patch and gold stitching on the brim", soldOut: false },
      { id: "official-cap-bar-cap-caramel-trucker--default", name: "The Official Cap Bar Cap, caramel trucker", image: "images/showcase/official-cap-bar-cap-caramel-trucker-sm.webp", imageFull: "images/showcase/official-cap-bar-cap-caramel-trucker.webp", alt: "Caramel brown trucker cap with black mesh back and a round black and gold embroidered The Cap Bar patch", soldOut: false }
    ],
  },
  {
    id: "the-901",
    name: "901 Collection",
    collection: "901 Collection",
    collectionId: "the-901",
    style: "trucker",
    description: "Memphis pride: 901 Collection truckers.",
    price: 30,
    image: "images/showcase/grizz-901-blue-trucker-sm.webp",
    imageFull: "images/showcase/grizz-901-blue-trucker.webp",
    comingSoon: true,
    colors: [
      { id: "grizz-901-blue-trucker--default", name: "901 Collection trucker, royal blue", image: "images/showcase/grizz-901-blue-trucker-sm.webp", imageFull: "images/showcase/grizz-901-blue-trucker.webp", alt: "Royal blue and white trucker with a blue and gold 901 patch", soldOut: false },
      { id: "grizz-901-dark-trucker--default", name: "901 Collection trucker, dark", image: "images/showcase/grizz-901-dark-trucker-sm.webp", imageFull: "images/showcase/grizz-901-dark-trucker.webp", alt: "Dark trucker with a blue and gold 901 patch", soldOut: false }
    ],
  },
  {
    id: "queen-aint-easy-cap",
    name: "Being the Queen Ain't Easy",
    collection: "Queen Bling Collection",
    collectionId: "queen-bling",
    style: "distressed cap",
    description: "Hot pink distressed cap on a mannequin with a gold glitter Being the Queen Ain't Easy patch and a bee",
    price: 30,
    image: "images/showcase/queen-aint-easy-cap-sm.webp",
    imageFull: "images/showcase/queen-aint-easy-cap.webp",
    comingSoon: false,
    colors: [
      { id: "queen-aint-easy-cap--default", name: "As shown", image: "images/showcase/queen-aint-easy-cap-sm.webp", imageFull: "images/showcase/queen-aint-easy-cap.webp", alt: "Hot pink distressed cap on a mannequin with a gold glitter Being the Queen Ain't Easy patch and a bee", soldOut: false }
    ],
  },
  {
    id: "queen-trucker",
    name: "Queen trucker",
    collection: "Queen Bling Collection",
    collectionId: "queen-bling",
    style: "trucker",
    description: "Dark trucker on a mannequin with a white Queen script patch, a crown, roses, a gold bee and a leopard lightning bolt",
    price: 30,
    image: "images/showcase/queen-trucker-sm.webp",
    imageFull: "images/showcase/queen-trucker.webp",
    comingSoon: false,
    colors: [
      { id: "queen-trucker--default", name: "As shown", image: "images/showcase/queen-trucker-sm.webp", imageFull: "images/showcase/queen-trucker.webp", alt: "Dark trucker on a mannequin with a white Queen script patch, a crown, roses, a gold bee and a leopard lightning bolt", soldOut: false }
    ],
  },
  {
    id: "love-bus-trucker",
    name: "Love bus trucker",
    collection: "Love & Peace Collection",
    collectionId: "love-peace",
    style: "trucker",
    description: "Royal blue and white trucker on a mannequin with a VW bus, Love and Peace patch",
    price: 30,
    image: "images/showcase/love-bus-trucker-sm.webp",
    imageFull: "images/showcase/love-bus-trucker.webp",
    comingSoon: false,
    colors: [
      { id: "love-bus-trucker--default", name: "As shown", image: "images/showcase/love-bus-trucker-sm.webp", imageFull: "images/showcase/love-bus-trucker.webp", alt: "Royal blue and white trucker on a mannequin with a VW bus, Love and Peace patch", soldOut: false }
    ],
  },
  {
    id: "peace-trucker",
    name: "Peace trucker",
    collection: "Love & Peace Collection",
    collectionId: "love-peace",
    style: "trucker",
    description: "Royal blue and white trucker on a mannequin with a colorful Peace patch",
    price: 30,
    image: "images/showcase/peace-trucker-sm.webp",
    imageFull: "images/showcase/peace-trucker.webp",
    comingSoon: false,
    colors: [
      { id: "peace-trucker--default", name: "As shown", image: "images/showcase/peace-trucker-sm.webp", imageFull: "images/showcase/peace-trucker.webp", alt: "Royal blue and white trucker on a mannequin with a colorful Peace patch", soldOut: false }
    ],
  },
  {
    id: "sun-moon-peace-trucker",
    name: "Sun, moon and Peace trucker",
    collection: "Love & Peace Collection",
    collectionId: "love-peace",
    style: "trucker",
    description: "Royal blue and white trucker on a mannequin with a sun and moon patch and a Peace patch",
    price: 30,
    image: "images/showcase/sun-moon-peace-trucker-sm.webp",
    imageFull: "images/showcase/sun-moon-peace-trucker.webp",
    comingSoon: false,
    colors: [
      { id: "sun-moon-peace-trucker--default", name: "As shown", image: "images/showcase/sun-moon-peace-trucker-sm.webp", imageFull: "images/showcase/sun-moon-peace-trucker.webp", alt: "Royal blue and white trucker on a mannequin with a sun and moon patch and a Peace patch", soldOut: false }
    ],
  },
  {
    id: "love-flowers-trucker",
    name: "Love trucker",
    collection: "Love & Peace Collection",
    collectionId: "love-peace",
    style: "trucker",
    description: "Royal blue and white trucker on a mannequin with a flowered Love patch and a paisley heart",
    price: 30,
    image: "images/showcase/love-flowers-trucker-sm.webp",
    imageFull: "images/showcase/love-flowers-trucker.webp",
    comingSoon: false,
    colors: [
      { id: "love-flowers-trucker--default", name: "As shown", image: "images/showcase/love-flowers-trucker-sm.webp", imageFull: "images/showcase/love-flowers-trucker.webp", alt: "Royal blue and white trucker on a mannequin with a flowered Love patch and a paisley heart", soldOut: false }
    ],
  },
  {
    id: "main-character-trucker",
    name: "Main Character Energy",
    collection: "Pretty & Spoiled Collection",
    collectionId: "pretty-spoiled",
    style: "trucker",
    description: "Pink and white trucker with Main Character, Pink, Limited Edition and All the Pretty Girls Walk Like This patches",
    price: 30,
    image: "images/showcase/main-character-trucker-sm.webp",
    imageFull: "images/showcase/main-character-trucker.webp",
    comingSoon: false,
    colors: [
      { id: "main-character-trucker--default", name: "As shown", image: "images/showcase/main-character-trucker-sm.webp", imageFull: "images/showcase/main-character-trucker.webp", alt: "Pink and white trucker with Main Character, Pink, Limited Edition and All the Pretty Girls Walk Like This patches", soldOut: false }
    ],
  },
  {
    id: "very-demure-trucker",
    name: "Very Demure",
    collection: "Pretty & Spoiled Collection",
    collectionId: "pretty-spoiled",
    style: "trucker",
    description: "Pink and white trucker with Very Demure, Somebody's Problem and a pink cherries patch",
    price: 30,
    image: "images/showcase/very-demure-trucker-sm.webp",
    imageFull: "images/showcase/very-demure-trucker.webp",
    comingSoon: false,
    colors: [
      { id: "very-demure-trucker--default", name: "As shown", image: "images/showcase/very-demure-trucker-sm.webp", imageFull: "images/showcase/very-demure-trucker.webp", alt: "Pink and white trucker with Very Demure, Somebody's Problem and a pink cherries patch", soldOut: false }
    ],
  },
  {
    id: "husbands-tab-trucker",
    name: "Put It On My Husband's Tab",
    collection: "Pretty & Spoiled Collection",
    collectionId: "pretty-spoiled",
    style: "trucker",
    description: "Light blue and white trucker on a mannequin with Put It On My Husband's Tab and I'm Not Yours patches",
    price: 30,
    image: "images/showcase/husbands-tab-trucker-sm.webp",
    imageFull: "images/showcase/husbands-tab-trucker.webp",
    comingSoon: false,
    colors: [
      { id: "husbands-tab-trucker--default", name: "As shown", image: "images/showcase/husbands-tab-trucker-sm.webp", imageFull: "images/showcase/husbands-tab-trucker.webp", alt: "Light blue and white trucker on a mannequin with Put It On My Husband's Tab and I'm Not Yours patches", soldOut: false }
    ],
  },
  {
    id: "blue-collar-spoiled-trucker",
    name: "Spoiled by My Blue Collar Man",
    collection: "Pretty & Spoiled Collection",
    collectionId: "pretty-spoiled",
    style: "trucker",
    description: "Light blue and white trucker with a pink Spoiled by My Blue Collar Man patch",
    price: 30,
    image: "images/showcase/blue-collar-spoiled-trucker-sm.webp",
    imageFull: "images/showcase/blue-collar-spoiled-trucker.webp",
    comingSoon: false,
    colors: [
      { id: "blue-collar-spoiled-trucker--default", name: "As shown", image: "images/showcase/blue-collar-spoiled-trucker-sm.webp", imageFull: "images/showcase/blue-collar-spoiled-trucker.webp", alt: "Light blue and white trucker with a pink Spoiled by My Blue Collar Man patch", soldOut: false }
    ],
  },
  {
    id: "excuse-me-trucker",
    name: "Excuse Me trucker",
    collection: "Pretty & Spoiled Collection",
    collectionId: "pretty-spoiled",
    style: "trucker",
    description: "Pink and white trucker with an Excuse Me, You Look Like You Love Me patch",
    price: 30,
    image: "images/showcase/excuse-me-trucker-sm.webp",
    imageFull: "images/showcase/excuse-me-trucker.webp",
    comingSoon: false,
    colors: [
      { id: "excuse-me-trucker--default", name: "As shown", image: "images/showcase/excuse-me-trucker-sm.webp", imageFull: "images/showcase/excuse-me-trucker.webp", alt: "Pink and white trucker with an Excuse Me, You Look Like You Love Me patch", soldOut: false }
    ],
  },
  {
    id: "certified-good-girl-beanie",
    name: "Certified Good Girl beanie",
    collection: "Pretty & Spoiled Collection",
    collectionId: "pretty-spoiled",
    style: "beanie",
    description: "Dusty pink beanie on a mannequin with a Certified Good Girl patch and a pink bow",
    price: 20,
    image: "images/showcase/certified-good-girl-beanie-sm.webp",
    imageFull: "images/showcase/certified-good-girl-beanie.webp",
    comingSoon: false,
    colors: [
      { id: "certified-good-girl-beanie--default", name: "As shown", image: "images/showcase/certified-good-girl-beanie-sm.webp", imageFull: "images/showcase/certified-good-girl-beanie.webp", alt: "Dusty pink beanie on a mannequin with a Certified Good Girl patch and a pink bow", soldOut: false }
    ],
  },
  {
    id: "boss-lady-omg-cap",
    name: "Boss Lady OMG",
    collection: "Boss Lady Collection",
    collectionId: "boss-lady",
    style: "distressed cap",
    description: "Green distressed cap on a mannequin with a Boss Lady OMG patch",
    price: 30,
    image: "images/showcase/boss-lady-omg-cap-sm.webp",
    imageFull: "images/showcase/boss-lady-omg-cap.webp",
    comingSoon: false,
    colors: [
      { id: "boss-lady-omg-cap--default", name: "As shown", image: "images/showcase/boss-lady-omg-cap-sm.webp", imageFull: "images/showcase/boss-lady-omg-cap.webp", alt: "Green distressed cap on a mannequin with a Boss Lady OMG patch", soldOut: false }
    ],
  },
  {
    id: "booked-busy-blessed-cap",
    name: "Booked Busy Blessed",
    collection: "Boss Lady Collection",
    collectionId: "boss-lady",
    style: "distressed cap",
    description: "Hot pink distressed cap on a mannequin with a Booked Busy Blessed patch",
    price: 30,
    image: "images/showcase/booked-busy-blessed-cap-sm.webp",
    imageFull: "images/showcase/booked-busy-blessed-cap.webp",
    comingSoon: false,
    colors: [
      { id: "booked-busy-blessed-cap--default", name: "As shown", image: "images/showcase/booked-busy-blessed-cap-sm.webp", imageFull: "images/showcase/booked-busy-blessed-cap.webp", alt: "Hot pink distressed cap on a mannequin with a Booked Busy Blessed patch", soldOut: false }
    ],
  },
  {
    id: "good-vibes-hawaii-cap",
    name: "Good Vibes Hawaii cap",
    collection: "Cool Vibes Collection",
    collectionId: "cool-vibes",
    style: "cap",
    description: "White and light blue cap with Hawaii, Beach Bum and Chill patches",
    price: 30,
    image: "images/showcase/good-vibes-hawaii-cap-sm.webp",
    imageFull: "images/showcase/good-vibes-hawaii-cap.webp",
    comingSoon: false,
    colors: [
      { id: "good-vibes-hawaii-cap--default", name: "As shown", image: "images/showcase/good-vibes-hawaii-cap-sm.webp", imageFull: "images/showcase/good-vibes-hawaii-cap.webp", alt: "White and light blue cap with Hawaii, Beach Bum and Chill patches", soldOut: false }
    ],
  },
  {
    id: "good-vibes-limited-edition-cap",
    name: "Limited Edition Good Vibes cap",
    collection: "Cool Vibes Collection",
    collectionId: "cool-vibes",
    style: "cap",
    description: "White and light blue cap with Limited Edition and Good Vibes patches",
    price: 30,
    image: "images/showcase/good-vibes-limited-edition-cap-sm.webp",
    imageFull: "images/showcase/good-vibes-limited-edition-cap.webp",
    comingSoon: false,
    colors: [
      { id: "good-vibes-limited-edition-cap--default", name: "As shown", image: "images/showcase/good-vibes-limited-edition-cap-sm.webp", imageFull: "images/showcase/good-vibes-limited-edition-cap.webp", alt: "White and light blue cap with Limited Edition and Good Vibes patches", soldOut: false }
    ],
  },
  {
    id: "black-girl-magic-cap",
    name: "Black Girl Magic",
    collection: "Black Girls Magic Collection",
    collectionId: "black-girls-magic",
    style: "distressed cap",
    description: "Burgundy distressed cap on a mannequin with a Black Girl Magic patch, lips and an afro girl patch",
    price: 30,
    image: "images/showcase/black-girl-magic-cap-sm.webp",
    imageFull: "images/showcase/black-girl-magic-cap.webp",
    comingSoon: false,
    colors: [
      { id: "black-girl-magic-cap--default", name: "As shown", image: "images/showcase/black-girl-magic-cap-sm.webp", imageFull: "images/showcase/black-girl-magic-cap.webp", alt: "Burgundy distressed cap on a mannequin with a Black Girl Magic patch, lips and an afro girl patch", soldOut: false }
    ],
  },
  {
    id: "black-girl-magic-camo",
    name: "Black Girl Magic camo",
    collection: "Black Girls Magic Collection",
    collectionId: "black-girls-magic",
    style: "trucker",
    description: "Gray camo trucker on a mannequin with a Black Girl Magic queen patch and a High Maintenance side patch",
    price: 30,
    image: "images/showcase/black-girl-magic-camo-sm.webp",
    imageFull: "images/showcase/black-girl-magic-camo.webp",
    comingSoon: false,
    colors: [
      { id: "black-girl-magic-camo--default", name: "As shown", image: "images/showcase/black-girl-magic-camo-sm.webp", imageFull: "images/showcase/black-girl-magic-camo.webp", alt: "Gray camo trucker on a mannequin with a Black Girl Magic queen patch and a High Maintenance side patch", soldOut: false }
    ],
  },
  {
    id: "unapologetically-pink-cap",
    name: "Unapologetically Pretty",
    collection: "Black Girls Magic Collection",
    collectionId: "black-girls-magic",
    style: "distressed cap",
    description: "Hot pink distressed cap on a mannequin with Unapologetically Pretty, Black and Educated and Black Girl Magic patches",
    price: 30,
    image: "images/showcase/unapologetically-pink-cap-sm.webp",
    imageFull: "images/showcase/unapologetically-pink-cap.webp",
    comingSoon: false,
    colors: [
      { id: "unapologetically-pink-cap--default", name: "As shown", image: "images/showcase/unapologetically-pink-cap-sm.webp", imageFull: "images/showcase/unapologetically-pink-cap.webp", alt: "Hot pink distressed cap on a mannequin with Unapologetically Pretty, Black and Educated and Black Girl Magic patches", soldOut: false }
    ],
  },
  {
    id: "black-queen-cap",
    name: "Black Queen Nutrition Facts",
    collection: "Black Girls Magic Collection",
    collectionId: "black-girls-magic",
    style: "distressed cap",
    description: "Navy distressed cap on a mannequin with a red and white Black Queen Nutrition Facts patch",
    price: 30,
    image: "images/showcase/black-queen-cap-sm.webp",
    imageFull: "images/showcase/black-queen-cap.webp",
    comingSoon: false,
    colors: [
      { id: "black-queen-cap--default", name: "As shown", image: "images/showcase/black-queen-cap-sm.webp", imageFull: "images/showcase/black-queen-cap.webp", alt: "Navy distressed cap on a mannequin with a red and white Black Queen Nutrition Facts patch", soldOut: false }
    ],
  },
  {
    id: "black-beautiful-blessed-trucker",
    name: "Black Beautiful Blessed trucker",
    collection: "Black Girls Magic Collection",
    collectionId: "black-girls-magic",
    style: "trucker",
    description: "Burgundy trucker on a mannequin with a Black Beautiful Blessed patch",
    price: 30,
    image: "images/showcase/black-beautiful-blessed-trucker-sm.webp",
    imageFull: "images/showcase/black-beautiful-blessed-trucker.webp",
    comingSoon: false,
    colors: [
      { id: "black-beautiful-blessed-trucker--default", name: "As shown", image: "images/showcase/black-beautiful-blessed-trucker-sm.webp", imageFull: "images/showcase/black-beautiful-blessed-trucker.webp", alt: "Burgundy trucker on a mannequin with a Black Beautiful Blessed patch", soldOut: false }
    ],
  },
  {
    id: "black-beautiful-blessed-cap",
    name: "Black Beautiful Blessed",
    collection: "Black Girls Magic Collection",
    collectionId: "black-girls-magic",
    style: "distressed cap",
    description: "Charcoal distressed cap with a Black Beautiful Blessed patch and a Magic afro girl side patch",
    price: 30,
    image: "images/showcase/black-beautiful-blessed-cap-sm.webp",
    imageFull: "images/showcase/black-beautiful-blessed-cap.webp",
    comingSoon: false,
    colors: [
      { id: "black-beautiful-blessed-cap--default", name: "As shown", image: "images/showcase/black-beautiful-blessed-cap-sm.webp", imageFull: "images/showcase/black-beautiful-blessed-cap.webp", alt: "Charcoal distressed cap with a Black Beautiful Blessed patch and a Magic afro girl side patch", soldOut: false }
    ],
  },
  {
    id: "i-will-trust-camo",
    name: "I Will Trust camo cap",
    collection: "The Trinity Collection",
    collectionId: "trinity",
    style: "cap",
    description: "Gray camo cap with I Will Trust and Redeemed patches",
    price: 30,
    image: "images/showcase/i-will-trust-camo-sm.webp",
    imageFull: "images/showcase/i-will-trust-camo.webp",
    comingSoon: false,
    colors: [
      { id: "i-will-trust-camo--default", name: "As shown", image: "images/showcase/i-will-trust-camo-sm.webp", imageFull: "images/showcase/i-will-trust-camo.webp", alt: "Gray camo cap with I Will Trust and Redeemed patches", soldOut: false }
    ],
  },
  {
    id: "greek-inspired-pink-cap",
    name: "Pink Greek inspired cap",
    collection: "Greek Inspired Collection",
    collectionId: "greek-inspired",
    style: "distressed cap",
    description: "Pink distressed cap on a mannequin with a sparkling pink and green bow, 1908 and ivy leaf patch",
    price: 30,
    image: "images/showcase/greek-inspired-pink-cap-sm.webp",
    imageFull: "images/showcase/greek-inspired-pink-cap.webp",
    comingSoon: false,
    colors: [
      { id: "greek-inspired-pink-cap--default", name: "As shown", image: "images/showcase/greek-inspired-pink-cap-sm.webp", imageFull: "images/showcase/greek-inspired-pink-cap.webp", alt: "Pink distressed cap on a mannequin with a sparkling pink and green bow, 1908 and ivy leaf patch", soldOut: false }
    ],
  },
  {
    id: "greek-inspired-brown-cap",
    name: "Brown Greek inspired cap",
    collection: "Greek Inspired Collection",
    collectionId: "greek-inspired",
    style: "distressed cap",
    description: "Brown distressed cap on a mannequin with a raised hand, fist, pearls, ivy and They Not Like Us patch",
    price: 30,
    image: "images/showcase/greek-inspired-brown-cap-sm.webp",
    imageFull: "images/showcase/greek-inspired-brown-cap.webp",
    comingSoon: false,
    colors: [
      { id: "greek-inspired-brown-cap--default", name: "As shown", image: "images/showcase/greek-inspired-brown-cap-sm.webp", imageFull: "images/showcase/greek-inspired-brown-cap.webp", alt: "Brown distressed cap on a mannequin with a raised hand, fist, pearls, ivy and They Not Like Us patch", soldOut: false }
    ],
  },
  {
    id: "sisters-keeper-pink-beanie",
    name: "I Am My Sister's Keeper beanie",
    collection: "Greek Inspired Collection",
    collectionId: "greek-inspired",
    style: "beanie",
    description: "Pink knit beanie on a mannequin with a heart patch reading I Am My Sister's Keeper",
    price: 20,
    image: "images/showcase/sisters-keeper-pink-beanie-sm.webp",
    imageFull: "images/showcase/sisters-keeper-pink-beanie.webp",
    comingSoon: false,
    colors: [
      { id: "sisters-keeper-pink-beanie--default", name: "As shown", image: "images/showcase/sisters-keeper-pink-beanie-sm.webp", imageFull: "images/showcase/sisters-keeper-pink-beanie.webp", alt: "Pink knit beanie on a mannequin with a heart patch reading I Am My Sister's Keeper", soldOut: false }
    ],
  },
  {
    id: "greek-inspired-red-lady-cap",
    name: "Black cap with red lady patch",
    collection: "Greek Inspired Collection",
    collectionId: "greek-inspired",
    style: "cap",
    description: "Black cap on a mannequin with a red and white patch of a lady in a wide-brim hat",
    price: 30,
    image: "images/showcase/greek-inspired-red-lady-cap-sm.webp",
    imageFull: "images/showcase/greek-inspired-red-lady-cap.webp",
    comingSoon: false,
    colors: [
      { id: "greek-inspired-red-lady-cap--default", name: "As shown", image: "images/showcase/greek-inspired-red-lady-cap-sm.webp", imageFull: "images/showcase/greek-inspired-red-lady-cap.webp", alt: "Black cap on a mannequin with a red and white patch of a lady in a wide-brim hat", soldOut: false }
    ],
  },
  {
    id: "greek-inspired-1913-cap",
    name: "Black 1913 cap",
    collection: "Greek Inspired Collection",
    collectionId: "greek-inspired",
    style: "cap",
    description: "Black cap on a mannequin with red patches: a lady in a red cap with 1913, and a letter E",
    price: 30,
    image: "images/showcase/greek-inspired-1913-cap-sm.webp",
    imageFull: "images/showcase/greek-inspired-1913-cap.webp",
    comingSoon: false,
    colors: [
      { id: "greek-inspired-1913-cap--default", name: "As shown", image: "images/showcase/greek-inspired-1913-cap-sm.webp", imageFull: "images/showcase/greek-inspired-1913-cap.webp", alt: "Black cap on a mannequin with red patches: a lady in a red cap with 1913, and a letter E", soldOut: false }
    ],
  },
  {
    id: "psycho-babe-hot-in-psychotic-trucker",
    name: "I Put the Hot in Psychotic trucker",
    collection: "The Psycho Babe Collection",
    collectionId: "psycho-babe",
    style: "trucker",
    description: "Pink and white trucker on a mannequin with a pink I Put the Hot in Psychotic patch, a pink star and a small side patch",
    price: 30,
    image: "images/showcase/psycho-babe-hot-in-psychotic-trucker-sm.webp",
    imageFull: "images/showcase/psycho-babe-hot-in-psychotic-trucker.webp",
    comingSoon: false,
    colors: [
      { id: "psycho-babe-hot-in-psychotic-trucker--default", name: "As shown", image: "images/showcase/psycho-babe-hot-in-psychotic-trucker-sm.webp", imageFull: "images/showcase/psycho-babe-hot-in-psychotic-trucker.webp", alt: "Pink and white trucker on a mannequin with a pink I Put the Hot in Psychotic patch, a pink star and a small side patch", soldOut: false }
    ],
  },
  {
    id: "psycho-babe-sweet-but-psycho-trucker",
    name: "Sweet but Psycho trucker",
    collection: "The Psycho Babe Collection",
    collectionId: "psycho-babe",
    style: "trucker",
    description: "Light blue and white trucker on a mannequin with a checkered Sweet but Psycho patch and a pink Main Character patch",
    price: 30,
    image: "images/showcase/psycho-babe-sweet-but-psycho-trucker-sm.webp",
    imageFull: "images/showcase/psycho-babe-sweet-but-psycho-trucker.webp",
    comingSoon: false,
    colors: [
      { id: "psycho-babe-sweet-but-psycho-trucker--default", name: "As shown", image: "images/showcase/psycho-babe-sweet-but-psycho-trucker-sm.webp", imageFull: "images/showcase/psycho-babe-sweet-but-psycho-trucker.webp", alt: "Light blue and white trucker on a mannequin with a checkered Sweet but Psycho patch and a pink Main Character patch", soldOut: false }
    ],
  },
  {
    id: "kids-girls-never-give-up",
    name: "Girls Never Give Up cap",
    collection: "The Kids Collection Inspired By Bella",
    collectionId: "kids",
    style: "cap",
    description: "Light pink cap on a mannequin with a Girls Never Give Up patch",
    price: 30,
    image: "images/showcase/kids-girls-never-give-up-sm.webp",
    imageFull: "images/showcase/kids-girls-never-give-up.webp",
    comingSoon: false,
    colors: [
      { id: "kids-girls-never-give-up--default", name: "As shown", image: "images/showcase/kids-girls-never-give-up-sm.webp", imageFull: "images/showcase/kids-girls-never-give-up.webp", alt: "Light pink cap on a mannequin with a Girls Never Give Up patch", soldOut: false }
    ],
  },
  {
    id: "kids-dear-future",
    name: "Dear Future, I'm Ready cap",
    collection: "The Kids Collection Inspired By Bella",
    collectionId: "kids",
    style: "distressed cap",
    description: "Dark charcoal distressed cap on a white mannequin with a black patch reading Dear Future, I'm Ready",
    price: 30,
    image: "images/showcase/kids-dear-future-sm.webp",
    imageFull: "images/showcase/kids-dear-future.webp",
    comingSoon: false,
    colors: [
      { id: "kids-dear-future--default", name: "As shown", image: "images/showcase/kids-dear-future-sm.webp", imageFull: "images/showcase/kids-dear-future.webp", alt: "Dark charcoal distressed cap on a white mannequin with a black patch reading Dear Future, I'm Ready", soldOut: false }
    ],
  },
  {
    id: "bad-hair-day-cap",
    name: "Bad Hair Day cap",
    collection: "The Kids Collection Inspired By Bella",
    collectionId: "kids",
    style: "distressed cap",
    description: "Dark navy distressed cap on a mannequin with a red and white Bad Hair Day patch",
    price: 30,
    image: "images/showcase/bad-hair-day-cap-sm.webp",
    imageFull: "images/showcase/bad-hair-day-cap.webp",
    comingSoon: false,
    colors: [
      { id: "bad-hair-day-cap--default", name: "As shown", image: "images/showcase/bad-hair-day-cap-sm.webp", imageFull: "images/showcase/bad-hair-day-cap.webp", alt: "Dark navy distressed cap on a mannequin with a red and white Bad Hair Day patch", soldOut: false }
    ],
  },
  {
    id: "kids-dream-it-do-it",
    name: "Dream It & Do It cap",
    collection: "The Kids Collection Inspired By Bella",
    collectionId: "kids",
    style: "distressed cap",
    description: "Dark charcoal distressed cap on a mannequin with a rainbow cloud patch reading Dream It & Do It",
    price: 30,
    image: "images/showcase/kids-dream-it-do-it-sm.webp",
    imageFull: "images/showcase/kids-dream-it-do-it.webp",
    comingSoon: false,
    colors: [
      { id: "kids-dream-it-do-it--default", name: "As shown", image: "images/showcase/kids-dream-it-do-it-sm.webp", imageFull: "images/showcase/kids-dream-it-do-it.webp", alt: "Dark charcoal distressed cap on a mannequin with a rainbow cloud patch reading Dream It & Do It", soldOut: false }
    ],
  },
  {
    id: "kids-radiate-positivity",
    name: "Radiate Positivity cap",
    collection: "The Kids Collection Inspired By Bella",
    collectionId: "kids",
    style: "distressed cap",
    description: "Red distressed cap on a mannequin with a round rainbow Radiate Positivity patch",
    price: 30,
    image: "images/showcase/kids-radiate-positivity-sm.webp",
    imageFull: "images/showcase/kids-radiate-positivity.webp",
    comingSoon: false,
    colors: [
      { id: "kids-radiate-positivity--default", name: "As shown", image: "images/showcase/kids-radiate-positivity-sm.webp", imageFull: "images/showcase/kids-radiate-positivity.webp", alt: "Red distressed cap on a mannequin with a round rainbow Radiate Positivity patch", soldOut: false }
    ],
  },
  {
    id: "kids-concept-cash",
    name: "Concert Cash cap",
    collection: "The Kids Collection Inspired By Bella",
    collectionId: "kids",
    style: "distressed cap",
    description: "Dark charcoal distressed cap on a white mannequin with a tan piggy bank patch",
    price: 30,
    image: "images/showcase/kids-concept-cash-sm.webp",
    imageFull: "images/showcase/kids-concept-cash.webp",
    comingSoon: false,
    colors: [
      { id: "kids-concept-cash--default", name: "As shown", image: "images/showcase/kids-concept-cash-sm.webp", imageFull: "images/showcase/kids-concept-cash.webp", alt: "Dark charcoal distressed cap on a white mannequin with a tan piggy bank patch", soldOut: false }
    ],
  },
  {
    id: "kids-girl-power",
    name: "Girl Power cap",
    collection: "The Kids Collection Inspired By Bella",
    collectionId: "kids",
    style: "cap",
    description: "Magenta cap on a mannequin with Girl Power and Wonderful rainbow patches",
    price: 30,
    image: "images/showcase/kids-girl-power-sm.webp",
    imageFull: "images/showcase/kids-girl-power.webp",
    comingSoon: false,
    colors: [
      { id: "kids-girl-power--default", name: "As shown", image: "images/showcase/kids-girl-power-sm.webp", imageFull: "images/showcase/kids-girl-power.webp", alt: "Magenta cap on a mannequin with Girl Power and Wonderful rainbow patches", soldOut: false }
    ],
  },
  {
    id: "ms-sarcastic-la-la-la",
    name: "La La La, I'm Not Listening",
    collection: "The Ms. Sarcastic Collection",
    collectionId: "ms-sarcastic",
    style: "cap",
    description: "Black cap with La La La, I'm Not Listening, But Did You Die?, Sarcasm and Cool patches",
    price: 30,
    image: "images/showcase/ms-sarcastic-la-la-la-sm.webp",
    imageFull: "images/showcase/ms-sarcastic-la-la-la.webp",
    comingSoon: false,
    colors: [
      { id: "ms-sarcastic-la-la-la--default", name: "As shown", image: "images/showcase/ms-sarcastic-la-la-la-sm.webp", imageFull: "images/showcase/ms-sarcastic-la-la-la.webp", alt: "Black cap with La La La, I'm Not Listening, But Did You Die?, Sarcasm and Cool patches", soldOut: false }
    ],
  },
  {
    id: "ms-sarcastic-amazing",
    name: "Amazing",
    collection: "The Ms. Sarcastic Collection",
    collectionId: "ms-sarcastic",
    style: "cap",
    description: "Black cap with My Mom Thinks I'm Special, Don't Mistake My Kindness for Weakness and Amazing patches",
    price: 30,
    image: "images/showcase/ms-sarcastic-amazing-sm.webp",
    imageFull: "images/showcase/ms-sarcastic-amazing.webp",
    comingSoon: false,
    colors: [
      { id: "ms-sarcastic-amazing--default", name: "As shown", image: "images/showcase/ms-sarcastic-amazing-sm.webp", imageFull: "images/showcase/ms-sarcastic-amazing.webp", alt: "Black cap with My Mom Thinks I'm Special, Don't Mistake My Kindness for Weakness and Amazing patches", soldOut: false }
    ],
  },
  {
    id: "coffee-cap",
    name: "This Man Runs on Coffee and Jesus cap",
    collection: "Coffee Collection",
    collectionId: "coffee",
    style: "cap",
    description: "Coffee-colored adjustable cap on a display head with a patch reading This Man Runs on Coffee and Jesus",
    price: 30,
    image: "images/showcase/coffee-cap-sm.webp",
    imageFull: "images/showcase/coffee-cap.webp",
    comingSoon: false,
    colors: [
      { id: "coffee-cap--default", name: "As shown", image: "images/showcase/coffee-cap-sm.webp", imageFull: "images/showcase/coffee-cap.webp", alt: "Coffee-colored adjustable cap on a display head with a patch reading This Man Runs on Coffee and Jesus", soldOut: false }
    ],
  }
];
