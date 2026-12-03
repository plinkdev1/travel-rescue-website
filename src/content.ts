/**
 * The site's copy and catalogue, shared by every edition. The brand name is
 * filled in from the brand file, so one text serves Travel Rescue and Rebound.
 *
 * Figures marked as samples are illustrative: this site presents a proof of
 * concept, and the footer says so.
 */
import { brand } from "./brands";

const N = brand.id === "rebound" ? "Rebound" : brand.name;

export const img = (name: string, small = false) => `./img/${name}${small ? "-sm" : ""}.webp`;

export type Kit = {
  slug: "essentials" | "comfort" | "premium" | "luxury";
  name: string;
  line: string;
  pricePerDay: number;
  deposit: number;
  image: string;
  /** A lifestyle photo for the showroom cards. */
  cardImage: string;
  gallery: string[];
  bigWord: string;
  blurb: string;
  long: string;
  sizes: string[];
  inside: string[];
  features: { icon: IconKey; label: string }[];
  specs: { tab: string; items: { title: string; body: string }[] }[];
  tone: "accent" | "stone" | "night" | "cognac";
};

export type IconKey = "clock" | "shield" | "swap" | "bag" | "shirt" | "shoe" | "plug" | "drop" | "map" | "truck" | "seal" | "star" | "lock" | "leaf" | "phone" | "chat";

export const money = (value: number) => `€${value.toFixed(2)}`;

export const kits: Kit[] = [
  {
    slug: "essentials",
    name: "Essentials Kit",
    line: "Day one",
    pricePerDay: 19.95,
    deposit: 50,
    image: "kit-essentials",
    cardImage: "social-barcelona",
    gallery: ["kit-essentials", "kit-flatlay", "social-barcelona"],
    bigWord: "Day One",
    blurb: "One clean outfit, the basics and a bag — enough to get through today.",
    long: "Everything you need for the first twenty-four hours after your luggage goes missing: a clean outfit, fresh underwear and socks, travel toiletries and a foldable duffel to carry it all.",
    sizes: ["S", "M", "L", "XL"],
    inside: ["T-shirt and trousers", "Underwear and socks", "Toothbrush, paste, deodorant", "Travel shampoo and wash", "Foldable duffel bag"],
    features: [
      { icon: "clock", label: "Ready in 20 min" },
      { icon: "seal", label: "Sealed and clean" },
      { icon: "swap", label: "Return anywhere" },
    ],
    specs: [
      {
        tab: "Clothing & fit",
        items: [
          { title: "Fresh, laundered garments", body: "Washed at 60°C and inspected before every kit is sealed" },
          { title: "Four sizes", body: "S to XL, unisex cuts that fit most travellers" },
          { title: "Layer-friendly", body: "Neutral colours that go with what you are wearing" },
          { title: "Yours to keep or return", body: "Return it, or keep pieces at a fixed buy-out price" },
        ],
      },
      {
        tab: "Hygiene",
        items: [
          { title: "New, unopened toiletries", body: "Never reused — every kit gets a fresh set" },
          { title: "Cabin-size bottles", body: "Under 100 ml, ready for your next flight" },
          { title: "Toothbrush and paste", body: "Individually wrapped" },
          { title: "Deodorant", body: "Fragrance-free" },
        ],
      },
      {
        tab: "Seal & return",
        items: [
          { title: "Tamper-evident seal", body: "The number is checked at every handover" },
          { title: "Return seal included", body: "Reseal the bag when you are done" },
          { title: "Any rescue point", body: "Drop it off in this city or the next" },
          { title: "Deposit back on return", body: "Released as soon as the kit is checked in" },
        ],
      },
    ],
    tone: "accent",
  },
  {
    slug: "comfort",
    name: "Comfort Kit",
    line: "Most chosen",
    pricePerDay: 29.95,
    deposit: 80,
    image: "kit-comfort",
    cardImage: "social-train",
    gallery: ["kit-comfort", "kit-flatlay", "social-train"],
    bigWord: "Comfort",
    blurb: "Two outfits, a warm layer, shoes and a full hygiene kit — a couple of days, sorted.",
    long: "Our most chosen kit. Two complete outfits, a warm layer, comfortable shoes, a full hygiene kit, a towel and a universal adapter, packed in a weekender you will be glad to carry.",
    sizes: ["S", "M", "L", "XL"],
    inside: ["Two outfits and a hoodie", "Trainers in your size", "Full hygiene kit", "Microfibre towel", "Universal travel adapter", "Weekender bag"],
    features: [
      { icon: "shirt", label: "Two full outfits" },
      { icon: "shoe", label: "Shoes in your size" },
      { icon: "plug", label: "Charger & adapter" },
    ],
    specs: [
      {
        tab: "Clothing & fit",
        items: [
          { title: "Two outfits and a layer", body: "Enough for two days and a cold evening" },
          { title: "Trainers, EU 36–46", body: "Choose your size when you book" },
          { title: "Laundered and inspected", body: "Every garment is checked before sealing" },
          { title: "Keep what you love", body: "Fixed buy-out price for any piece" },
        ],
      },
      {
        tab: "Travel extras",
        items: [
          { title: "Universal adapter", body: "Works in more than 150 countries" },
          { title: "Microfibre towel", body: "Quick-drying, packs flat" },
          { title: "Full hygiene kit", body: "New, unopened, cabin-size" },
          { title: "Weekender bag", body: "Padded handles, shoulder strap" },
        ],
      },
      {
        tab: "Seal & return",
        items: [
          { title: "Tamper-evident seal", body: "The number is checked at every handover" },
          { title: "Return seal included", body: "Reseal the bag when you are done" },
          { title: "One-way returns", body: "Pick up in one city, return in another" },
          { title: "Deposit back on return", body: "Released as soon as the kit is checked in" },
        ],
      },
    ],
    tone: "stone",
  },
  {
    slug: "premium",
    name: "Premium Kit",
    line: "Long stay",
    pricePerDay: 49.95,
    deposit: 150,
    image: "kit-premium",
    cardImage: "social-mirror",
    gallery: ["kit-premium", "kit-flatlay", "social-mirror"],
    bigWord: "Premium",
    blurb: "Three outfits, a jacket, smart shoes, tech and a cabin trolley — for a longer trip.",
    long: "For the trip that cannot be cancelled. Three outfits including smart wear, a jacket, smart shoes, premium toiletries, a charging kit and a cabin trolley — ready for a meeting, a wedding or a week away.",
    sizes: ["S", "M", "L", "XL"],
    inside: ["Three outfits incl. smart wear", "Jacket", "Smart shoes and trainers", "Premium toiletries", "Charging kit and adapter", "Cabin trolley"],
    features: [
      { icon: "bag", label: "Cabin trolley" },
      { icon: "star", label: "Smart wear" },
      { icon: "phone", label: "Tech kit" },
    ],
    specs: [
      {
        tab: "Clothing & fit",
        items: [
          { title: "Three outfits incl. smart wear", body: "From a business meeting to dinner" },
          { title: "Jacket", body: "Water-resistant, packable" },
          { title: "Two pairs of shoes", body: "Smart and casual, in your size" },
          { title: "Tailored sizes", body: "Choose S to XL and your shoe size" },
        ],
      },
      {
        tab: "Tech & travel",
        items: [
          { title: "Charging kit", body: "USB-C and Lightning cables, fast charger" },
          { title: "Universal adapter", body: "Works in more than 150 countries" },
          { title: "Cabin trolley", body: "Hard shell, four wheels, cabin-size" },
          { title: "Premium toiletries", body: "New, unopened, cabin-size" },
        ],
      },
      {
        tab: "Seal & return",
        items: [
          { title: "Tamper-evident seal", body: "The number is checked at every handover" },
          { title: "Return seal included", body: "Reseal the trolley when you are done" },
          { title: "One-way returns", body: "Pick up in one city, return in another" },
          { title: "Deposit back on return", body: "Released as soon as the kit is checked in" },
        ],
      },
    ],
    tone: "night",
  },
  {
    slug: "luxury",
    name: "Luxury Kit",
    line: "Tier four",
    pricePerDay: 99.95,
    deposit: 300,
    image: "kit-luxury",
    cardImage: "social-hotel",
    gallery: ["kit-luxury", "kit-luxury-flatlay", "social-hotel"],
    bigWord: "Luxury",
    blurb: "A leather weekender with tailored pieces, fine grooming and partner-brand designer wear.",
    long: "Our own leather-and-canvas weekender, packed with pieces from our premium partner brands: tailored trousers and a shirt, a fine-knit layer, leather shoes, full-size grooming and a silk travel set — for the dinner, the board meeting or the wedding you won't miss.",
    sizes: ["S", "M", "L", "XL"],
    inside: ["Tailored trousers and shirt", "Fine-knit layer", "Leather shoes and trainers", "Full-size grooming set", "Silk sleep and travel set", "Leather weekender"],
    features: [
      { icon: "star", label: "Partner designer wear" },
      { icon: "bag", label: "Leather weekender" },
      { icon: "shield", label: "Concierge hand-over" },
    ],
    specs: [
      {
        tab: "Clothing & fit",
        items: [
          { title: "Tailored pieces", body: "Trousers and shirt cut by our premium partner brands" },
          { title: "Fine-knit layer", body: "Merino or cashmere blend, packable" },
          { title: "Two pairs of shoes", body: "Leather and minimal trainers, in your size" },
          { title: "Fitted to you", body: "S to XL, and your shoe size when you book" },
        ],
      },
      {
        tab: "The bag",
        items: [
          { title: "Our own weekender", body: "Full-grain leather and canvas, brass hardware" },
          { title: "Cabin-size", body: "Fits the overhead locker on every major airline" },
          { title: "Keep it if you love it", body: "Buy the bag outright at the kit's fixed price" },
          { title: "Brand partner edition", body: "Seasonal versions co-designed with partner houses" },
        ],
      },
      {
        tab: "Seal & return",
        items: [
          { title: "Tamper-evident seal", body: "The number is checked at every handover" },
          { title: "Concierge hand-over", body: "At partner hotels, or delivered to your room" },
          { title: "One-way returns", body: "Pick up in one city, return in another" },
          { title: "Deposit back on return", body: "Released as soon as the kit is checked in" },
        ],
      },
    ],
    tone: "cognac",
  },
];

export const heroSlides = [
  { image: "hero-lisbon", title: "Back on your feet in twenty minutes", eyebrow: "Lost luggage, sorted" },
  { image: "courier-hotel", title: "Delivered to your hotel door", eyebrow: "Pickup or delivery" },
  { image: "airport-carousel", title: "When the carousel stops and your bag never comes", eyebrow: "Ready when you are" },
];

export const marquee = ["Ready in 20 minutes", "Return anywhere", "Deposit protected", "Sealed and clean", "Pickup or delivery"];

export const contents: { image: string; label: string }[] = [
  { image: "shirt", label: "Outfits" },
  { image: "shoe", label: "Shoes" },
  { image: "toiletries", label: "Toiletries" },
  { image: "adapter", label: "Adapters" },
  { image: "bag", label: "Bags" },
  { image: "seal", label: "Sealed" },
  { image: "reused", label: "Reused" },
  { image: "locker", label: "Lockers" },
];

export const statement = `${N} turns the worst moment of a trip into a short detour: a clean, sealed kit with everything you lost, waiting at a café, a hotel or a locker around the corner — or brought to your door — and returned anywhere when your bag turns up.`;

export const steps = [
  { image: "locker-station", title: "Find a kit near you", body: "Search your city or share your location. Cafés, hotels, lockers and hosts nearby show what they have ready, right now." },
  { image: "host-apartment", title: "Pick it up — or have it brought", body: "Show your code at the counter, open a locker, or have a courier bring the kit to your hotel. Every handover checks the seal." },
  { image: "social-train", title: "Use it, then return it anywhere", body: "Reseal the bag when your luggage turns up and drop it at any rescue point, in this city or the next. Your deposit comes straight back." },
];

export const reviews = [
  { avatar: 1, name: "Marta Oliveira", place: "Lisbon, Portugal", text: "The airline lost my case on the first day of a work trip. Twenty minutes later I had clean clothes and a toothbrush from the café next to my hotel." },
  { avatar: 2, name: "Daniel Hughes", place: "London, UK", text: "Booked from the baggage hall, picked it up at a locker on the way into town. The seal check made it feel properly looked after." },
  { avatar: 3, name: "Aiko Tanaka", place: "Osaka, Japan", text: "I returned the kit in a different city three days later. The deposit was back before I reached my next hotel." },
  { avatar: 4, name: "Samuel Okafor", place: "Lagos, Nigeria", text: "Had a wedding to attend and no luggage. The Premium kit had a smart shirt and shoes in my size. Lifesaver." },
  { avatar: 5, name: "Helen Carter", place: "Dublin, Ireland", text: "My phone went missing with my bag. The host at my apartment set everything up for me on the spot — no app needed." },
  { avatar: 6, name: "Arjun Mehta", place: "Bengaluru, India", text: "Delivered to my hotel within the hour, everything clean and exactly as listed. I kept the hoodie." },
];

export const social = ["social-paris", "social-mirror", "social-train", "social-barcelona", "traveller-airport", "hero-lisbon", "courier-hotel"];

export const floating = ["kit-flatlay", "seal-macro", "partner-hotel", "social-barcelona", "locker-station", "traveller-airport"];

export const partnerTypes = [
  { image: "partner-cafe", title: "Cafés and shops", body: "Keep a few sealed kits behind the counter and earn on every handover and return. No training beyond a five-minute guide." },
  { image: "partner-hotel", title: "Hotels", body: "Offer guests whose luggage went missing a kit at the front desk — a better first night, and a fee for you." },
  { image: "host-apartment", title: "Short-stay hosts", body: "Rent a kit to a guest who lost everything, phone included. You hand over a code; we handle payment and payout." },
  { image: "locker-station", title: "Lockers", body: "Open-all-hours points in stations and airports. Travellers open a door with their code; nobody needs to be there." },
  { image: "courier-hotel", title: "Couriers", body: "Deliver kits and collect returns on your own schedule. See the pay for each leg before you accept it." },
  { image: "servicer-inspect", title: "Laundry and servicing", body: "Clean, inspect and repack returned kits to our standard, paid per kit." },
];

export const cities: Record<string, { name: string; status: "live" | "soon" }[]> = {
  Europe: [
    { name: "Lisbon", status: "live" },
    { name: "Porto", status: "live" },
    { name: "Madrid", status: "live" },
    { name: "Barcelona", status: "live" },
    { name: "Paris", status: "live" },
    { name: "London", status: "live" },
    { name: "Amsterdam", status: "soon" },
    { name: "Berlin", status: "soon" },
    { name: "Rome", status: "soon" },
    { name: "Prague", status: "soon" },
  ],
  Americas: [
    { name: "New York", status: "soon" },
    { name: "Toronto", status: "soon" },
    { name: "São Paulo", status: "soon" },
    { name: "Mexico City", status: "soon" },
  ],
  "Asia-Pacific": [
    { name: "Tokyo", status: "soon" },
    { name: "Singapore", status: "soon" },
    { name: "Sydney", status: "soon" },
  ],
};

export const faqs = [
  { q: "What exactly is inside a kit?", a: "Each kit lists every item before you book: clothing in your size, new toiletries, a bag, and in larger kits shoes, a towel, an adapter and a charging kit. What you see on the kit page is what you get." },
  { q: "How quickly can I get one?", a: "Most travellers pick up a kit within twenty minutes at a nearby rescue point. Delivery to a hotel or address usually takes under an hour in the cities we serve." },
  { q: "Are the clothes clean?", a: "Every garment is laundered at 60°C, inspected and packed by a trained servicing partner, then sealed with a numbered tamper-evident seal. Toiletries are always new and unopened." },
  { q: "How does the deposit work?", a: "A refundable deposit is held when you book and released as soon as your kit is checked in at a return point. You can see its status in the app at any time." },
  { q: "Can I return it in a different city?", a: "Yes. Pick up in one city and return at any rescue point in another — choose your return point at checkout or later in the app." },
  { q: "I lost my phone too. Can I still rent a kit?", a: "Yes. Any partner host can set you up on the spot and give you a pickup code — you don't need the app or a phone." },
  { q: "Can I keep something?", a: "Yes. Every piece has a fixed buy-out price shown before you book. Keep what you like and return the rest." },
];

export const promises = [
  { icon: "chat" as IconKey, title: "Help around the clock", body: "Chat with your rescue point, your courier or our team, any time." },
  { icon: "swap" as IconKey, title: "Return anywhere", body: "Any rescue point, in this city or the next." },
  { icon: "truck" as IconKey, title: "Pickup or delivery", body: "Collect it in minutes or have it brought to you." },
  { icon: "shield" as IconKey, title: "Deposit protected", body: "Held securely and released the moment you return." },
];

export const nav = [
  { href: "#/", label: "Home" },
  { href: "#/kits/comfort", label: "Kits" },
  { href: "#/how-it-works", label: "How it works" },
  { href: "#/partners", label: "Become a partner" },
  { href: "#/cities", label: "Cities" },
  { href: "#/story", label: "Our story" },
  { href: "#/faq", label: "FAQ" },
  { href: "#/contact", label: "Contact" },
];

export const footerColumns = [
  { title: "Discover", links: [["Home", "#/"], ["How it works", "#/how-it-works"], ["Our story", "#/story"], ["Contact", "#/contact"], ["FAQ", "#/faq"]] },
  { title: "Our kits", links: [["Essentials Kit", "#/kits/essentials"], ["Comfort Kit", "#/kits/comfort"], ["Premium Kit", "#/kits/premium"], ["Luxury Kit", "#/kits/luxury"], ["Cities", "#/cities"]] },
  { title: "Partners", links: [["Cafés and shops", "#/partners"], ["Hotels and hosts", "#/partners"], ["Couriers", "#/partners"], ["Lockers", "#/partners"]] },
];

export const N_BRAND = N;
