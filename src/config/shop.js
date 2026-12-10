/* Set to false to restore the full site */
export const SITE_MAINTENANCE_ERROR = false;

/* ============================================================
   EDIT YOUR SHOP DETAILS HERE — this is the only place.
   Fill a value in and it appears on the site automatically.
   Leave "" and that item stays hidden. Examples in comments.
   ============================================================ */
export const SHOP = {
  phone: "+91 99666 42608", // e.g. "+91 98765 43210"  -> call buttons appear
  whatsapp: "919966642608", // digits only, e.g. "919876543210" -> WhatsApp buttons appear
  address:
    "Nawaz Reddy Complex, Plot No. 32-203/1, near Body Care Gym, LB Nagar, Shapur Nagar, IDA, Hyderabad - 500055",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Shanmukh%20Graphics%20%26%20Prints%2C%20Nawaz%20Reddy%20Complex%2C%20Plot%20No.%2032-203%2F1%2C%20near%20Body%20Care%20Gym%2C%20LB%20Nagar%2C%20Shapur%20Nagar%2C%20IDA%2C%20Hyderabad%20500055",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Shanmukh%20Graphics%20%26%20Prints%2C%20Nawaz%20Reddy%20Complex%2C%20Plot%20No.%2032-203%2F1%2C%20Shapur%20Nagar%2C%20Hyderabad%20500055&z=16&output=embed",
  hours: "", // e.g. "Mon–Sat, 9 AM – 9 PM"
  email: "", // e.g. "shanmukhprints@example.com"

  /* Starting prices shown beside each service. e.g. cards: "₹499 / 100 pcs" */
  prices: {
    cards: "",
    billbooks: "",
    flex: "",
    brochures: "",
    wedding: "",
    calendars: "",
    letterheads: "",
    stickers: "",
    logo: "",
    binding: "",
    frames: "",
    idcards: "",
    stamps: "",
  },

  /* Real reviews replace the summary list when added, e.g.
     { text: "Best printing shop in Shapur Nagar.", name: "Ramesh", when: "Jan 2026" } */
  reviews: [],
};

export const STARTER_CHIPS = [
  {
    label: "Visiting Cards",
    service: "Visiting / Business Cards",
    tell: "Name, shop, phone — and how many cards",
    next: "We set the design, you approve it, then we print.",
    img: "/assets/visiting-cards-bulk.svg",
  },
  {
    label: "Bill Books",
    service: "Bill Books",
    tell: "Shop name, GST/address, book size — and how many books",
    next: "We format columns, numbering, and duplicate/triplicate copies.",
    img: "/Images/BILL%20BOOKS.jpeg",
  },
  {
    label: "Flex Banner",
    service: "Flex / Banner / Vinyl Printing",
    tell: "Board size and what the banner must say",
    next: "We size the letters to be read from the road.",
    img: "/assets/flex.jpg",
  },
  {
    label: "Wedding Cards",
    service: "Wedding Invitations",
    tell: "Names, date, venue — and how many cards",
    next: "We proof every name and date with you before printing.",
    img: "/assets/wedding.jpg",
  },
  {
    label: "Flyers",
    service: "Brochures / Flyers / Pamphlets",
    tell: "The offer or event, and how many copies",
    next: "Digital for small runs, offset when quantity grows.",
    img: "/assets/flyers.webp",
  },
  {
    label: "Stickers",
    service: "Stickers / Labels",
    tell: "Label size and how many pieces",
    next: "Cut to the size your packing actually needs.",
    img: "/Images/STIC%20KERS.jpeg",
  },
  {
    label: "Logo Design",
    service: "Logo / Graphic Design",
    tell: "Your business name and what you sell",
    next: "Our designer drafts it; you pick and refine.",
    img: "/assets/logo-design.svg",
  },
  {
    label: "Photo Frames",
    service: "Photo Frames",
    tell: "Photo size, frame style — and how many frames",
    next: "We print and frame it neatly, ready to hang or gift.",
    img: "/Images/FRAMES%20PHOTO.jpeg",
  },
  {
    label: "ID Cards",
    service: "ID Cards",
    tell: "School or office name, lanyard — and quantity",
    next: "We proof every name and print crisp, durable PVC cards.",
    img: "/Images/ID%20CARDS.jpeg",
  },
  {
    label: "Stamps",
    service: "Stamps",
    tell: "Text or seal details, self-ink or wooden — and size",
    next: "We set the impression clearly and make it ready fast.",
    img: "/Images/STAMPS.jpeg",
  },
];

export const SERVICES = [
  {
    no: "01",
    cat: "business",
    title: "Visiting & Business Cards",
    desc: "Bulk visiting cards for shops, offices and professionals — standard or die-cut rounded corners. No artwork? The designer sets it in the shop.",
    tell: "Name, shop, phone, quantity",
    priceKey: "cards",
    service: "Visiting / Business Cards",
    img: "/assets/visiting-cards-bulk.svg",
  },
  {
    no: "02",
    cat: "business",
    title: "Bill Books",
    desc: "Numbered invoice books, cash memos, and duplicate/triplicate receipt pads for shops and offices.",
    tell: "Book size, copies (1+1 / 1+2), quantity",
    priceKey: "billbooks",
    service: "Bill Books",
    img: "/Images/BILL%20BOOKS.jpeg",
  },
  {
    no: "03",
    cat: "business",
    title: "Flex, Banner & Vinyl",
    desc: "Shop boards, offer banners and event backdrops, sized to be read from the road.",
    tell: "Board size, wording, date needed",
    priceKey: "flex",
    service: "Flex / Banner / Vinyl Printing",
    img: "/assets/flex.jpg",
  },
  {
    no: "04",
    cat: "business",
    title: "Brochures, Flyers & Pamphlets",
    desc: "Handbills and posters that carry an opening, an offer or an event across the neighbourhood.",
    tell: "The offer, quantity, area to cover",
    priceKey: "brochures",
    service: "Brochures / Flyers / Pamphlets",
    img: "/assets/flyers.webp",
  },
  {
    no: "05",
    cat: "business",
    title: "Wedding Invitations",
    desc: "Invitation cards designed with the family, proofed name by name, printed clean.",
    tell: "Names, date, venue, quantity",
    priceKey: "wedding",
    service: "Wedding Invitations",
    img: "/assets/wedding.jpg",
  },
  {
    no: "06",
    cat: "business",
    title: "Calendars & Diaries",
    desc: "Customised calendars and diaries that carry your business name through the whole year.",
    tell: "Quantity and your logo / photo",
    priceKey: "calendars",
    service: "Calendars / Diaries",
    img: "/assets/calendar.jpg",
  },
  {
    no: "07",
    cat: "business",
    title: "Letterheads & Envelopes",
    desc: "Office stationery matched to your card and logo — digital or offset, by quantity.",
    tell: "Logo file and quantity",
    priceKey: "letterheads",
    service: "Letterheads / Envelopes",
    img: "/Images/LATTER%20HEADS.jpeg",
  },
  {
    no: "08",
    cat: "branding",
    title: "Stickers & Labels",
    desc: "Product labels, packaging stickers and branding seals in the sizes your packing needs.",
    tell: "Label size and pieces",
    priceKey: "stickers",
    service: "Stickers / Labels",
    img: "/Images/STIC%20KERS.jpeg",
  },
  {
    no: "09",
    cat: "branding",
    title: "Logo & Graphic Design",
    desc: "Logos and layouts from the shop designer — the friendly help reviewers mention often.",
    tell: "Business name, what you sell",
    priceKey: "logo",
    service: "Logo / Graphic Design",
    img: "/assets/logo-design.svg",
  },
  {
    no: "10",
    cat: "branding",
    title: "Binding & Corporate Gifts",
    desc: "Saddle stitch, spiral and perfect binding, plus customised gifts for staff and clients.",
    tell: "Pages, copies, binding type",
    priceKey: "binding",
    service: "Binding / Corporate Gifts",
    img: "/assets/binding-gifts.jpg",
  },
  {
    no: "11",
    cat: "branding",
    title: "Photo Frames",
    desc: "Custom photo prints and framed pieces for homes, gifts, and shop walls.",
    tell: "Photo size, frame style, quantity",
    priceKey: "frames",
    service: "Photo Frames",
    img: "/Images/FRAMES%20PHOTO.jpeg",
  },
  {
    no: "12",
    cat: "business",
    title: "ID Cards",
    desc: "Durable PVC ID cards and lanyards for schools, colleges, offices, and events.",
    tell: "Names/photos, lanyard, quantity",
    priceKey: "idcards",
    service: "ID Cards",
    img: "/Images/ID%20CARDS.jpeg",
  },
  {
    no: "13",
    cat: "business",
    title: "Stamps",
    desc: "Self-inking, pre-inked, and wooden rubber stamps for shops, offices, and doctors.",
    tell: "Stamp wording, size, ink colour",
    priceKey: "stamps",
    service: "Stamps",
    img: "/Images/STAMPS.jpeg",
  },
];

export const WEEKLY_JOBS = [
  {
    jobno: "Job 01 — The Wedding",
    title: "Invitations the family proof-reads twice",
    desc: "Names, dates, venue, muhurtham — one spelling mistake ruins the card. So the design is checked with the family before a single sheet is printed.",
    checks: [
      "Every name and date proofed with you",
      "Design help if you have no artwork",
      "Printed clean, ready before the function",
    ],
    img: "/assets/wedding.jpg",
    alt: "Traditional Indian wedding invitation suite with envelope",
    flip: false,
  },
  {
    jobno: "Job 02 — The Shop Opening",
    title: "A board people can read from the road",
    desc: "A flex banner only works if a passing customer reads it in two seconds. Size, letter height and contrast are set for the street, not the screen.",
    checks: [
      "Flex, banner and vinyl at full street size",
      "Wording kept short and bold",
      "Finished to last outdoors",
    ],
    img: "/assets/flex.jpg",
    alt: "Large flex banners printed and displayed outdoors",
    flip: true,
  },
  {
    jobno: "Job 03 — The New Business",
    title: "First cards, first impression",
    desc: "A new shop needs a logo, a card and a board that match. All three are designed and printed here, so the name looks the same everywhere.",
    checks: [
      "Logo, card and letterhead matched",
      "Small first runs welcome",
      "Reorder the same design any time",
    ],
    img: "/assets/cards.jpg",
    alt: "Stacks of freshly printed visiting cards in many designs",
    flip: false,
    is3D: true,
  },
];

export const PRINT_METHODS = [
  {
    swatchClass: "sw-digital",
    title: "Digital",
    desc: "Quick, clean prints for everyday jobs. Small runs welcome, no big minimum.",
    best: "Best for — cards, small batches",
  },
  {
    swatchClass: "sw-offset",
    title: "Offset",
    desc: "Consistent colour across bulk work, where the per-piece price drops as quantity grows.",
    best: "Best for — brochures, calendars",
  },
  {
    swatchClass: "sw-screen",
    title: "Screen",
    desc: "Bold, lasting prints for customised work and corporate gifting.",
    best: "Best for — gifts, custom items",
  },
  {
    swatchClass: "sw-flex",
    title: "Flex & Vinyl",
    desc: "Boards and banners at full street size, finished to hold up outdoors.",
    best: "Best for — boards, banners",
  },
];

export const FINISHING_ITEMS = [
  {
    title: "Binding",
    desc: "Saddle stitch, spiral and perfect binding for brochures and books.",
  },
  {
    title: "Labels & Stickers",
    desc: "Cut to the size your product packing actually needs.",
  },
  {
    title: "Corporate Gifts",
    desc: "Customised gifts for staff and clients, printed in the shop.",
  },
];

export const COUNTER_ITEMS = [
  {
    caption: "Brochures, Flyers & Pamphlets",
    tag: "Offset · Digital",
    title: "Brochures & Flyers",
    img: "/assets/flyers.webp",
    alt: "Colourful printed flyers and leaflets",
  },
  {
    caption: "Stickers & Product Labels",
    tag: "Branding",
    title: "Stickers & Labels",
    img: "/assets/stickers.jpg",
    alt: "Sheet of printed stickers and labels",
  },
  {
    caption: "Customised Calendars & Diaries",
    tag: "Business",
    title: "Calendars & Diaries",
    img: "/assets/calendar.jpg",
    alt: "Printed wall calendar",
  },
  {
    caption: "Custom Photo Frames",
    tag: "Framing",
    title: "Photo Frames",
    img: "/Images/FRAMES%20PHOTO.jpeg",
    alt: "Custom wooden and collage photo frames",
  },
  {
    caption: "PVC ID Cards & Lanyards",
    tag: "Schools · Offices",
    title: "ID Cards",
    img: "/Images/ID%20CARDS.jpeg",
    alt: "Printed PVC ID cards with lanyards",
  },
  {
    caption: "Self-Inking & Wooden Stamps",
    tag: "Same Day",
    title: "Stamps",
    img: "/Images/STAMPS.jpeg",
    alt: "Self-inking rubber stamp",
  },
  {
    caption: "Numbered Bill Books & Invoice Pads",
    tag: "Offset · Business",
    title: "Bill Books",
    img: "/Images/BILL%20BOOKS.jpeg",
    alt: "Printed bill books and invoice pads",
  },
  {
    caption: "Business Letterheads & Stationery",
    tag: "Office Print",
    title: "Letterheads",
    img: "/Images/LATTER%20HEADS.jpeg",
    alt: "Printed business letterheads",
  },
];

export const DEFAULT_REVIEWS = [
  {
    title: "Low, reasonable prices",
    desc: "The point reviewers raise most — good printing that does not strain a small business budget.",
  },
  {
    title: "Clean, neat work",
    desc: "Finishing customers are happy to hand to their own customers.",
  },
  {
    title: "Ready on time",
    desc: "Jobs finished on schedule, even when the deadline is close.",
  },
  {
    title: "Friendly, humble service",
    desc: "Patient help from the team and designer on format, quantity and design choices.",
  },
];

export const VISIT_STEPS = [
  {
    n: "1",
    title: "Say what you need",
    desc: "The item, the approximate quantity, and the date you need it by.",
  },
  {
    n: "2",
    title: "Approve the design",
    desc: "Check the artwork and details with the designer before anything is printed.",
  },
  {
    n: "3",
    title: "We print & finish",
    desc: "Digital, offset, screen or large format — with binding where the job needs it.",
  },
  {
    n: "4",
    title: "Collect on time",
    desc: "Pick the finished work up from Shapur Nagar, ready when promised.",
  },
];

export const QUOTE_SERVICE_OPTIONS = [
  "Visiting / Business Cards",
  "Bill Books",
  "Flex / Banner / Vinyl Printing",
  "Brochures / Flyers / Pamphlets",
  "Posters",
  "Wedding Invitations",
  "Letterheads / Envelopes",
  "Calendars / Diaries",
  "Stickers / Labels",
  "Logo / Graphic Design",
  "Binding / Corporate Gifts",
  "Photo Frames",
  "ID Cards",
  "Stamps",
  "Something else",
];
