// Shared catering package options — used by both the package info cards
// (catering.vue) and the booking form (catering-booking-form.vue), so the
// two can never drift out of sync. Edit lists here only.

// ── Catering packages ──────────────────────────────────────────────────────
// Customers first pick a guest range; only the packages for that range show.
export type PaxRange = "50-100" | "100-200" | "200+";

export const PAX_RANGES: { id: PaxRange; label: string }[] = [
  { id: "50-100", label: "50 – 100 guests" },
  { id: "100-200", label: "100 – 200 guests" },
  { id: "200+", label: "More than 200 guests" }, // no fixed package → custom quote
];

export const PACKAGE_INCLUDES = [
  "Live Bingsu Station",
  "2 Servers",
  "3 Hours of service",
  "Transportation surcharges (varies on location)",
];

export interface CateringPackage {
  name: string;
  price: number;
  pax: PaxRange;
  serves: string;
  recommended?: boolean;
  mobileCart: boolean; // true = mobile cart included
}

export const PACKAGES: CateringPackage[] = [
  // 50 – 100 guests
  { name: "Intimate Celebration", price: 2000, pax: "50-100", mobileCart: false,
    serves: "Approx. 120 bowls of bingsu, topped with 3 bingsu toppings of choice" },
  { name: "And the Party Begins!", price: 2000, pax: "50-100", mobileCart: false,
    serves: "Approx. 100 bowls of bingsu (3 toppings of choice) + 80pcs Mini Croffles" },
  { name: "Small Crowd, Big Mood", price: 2000, pax: "50-100", mobileCart: false,
    serves: "Approx. 80 bowls of bingsu (3 toppings of choice) + 150pcs Mini Dubai Chewy Cookie" },
  { name: "The Sweet Spot", price: 2000, pax: "50-100", mobileCart: false, recommended: true,
    serves: "Approx. 80 bowls of bingsu (3 toppings of choice) + 80pcs Mini Croffles + 100pcs Mini Dubai Chewy Cookie" },
  // 100 – 200 guests
  { name: "Big Occasions", price: 2500, pax: "100-200", mobileCart: true, recommended: true,
    serves: "Approx. 200 bowls of bingsu, topped with 3 bingsu toppings of choice" },
  { name: "We're Celebrating!", price: 2500, pax: "100-200", mobileCart: true,
    serves: "Approx. 180 bowls of bingsu (3 toppings of choice) + 80pcs Mini Croffles" },
  { name: "The More the Merrier!", price: 2500, pax: "100-200", mobileCart: true,
    serves: "Approx. 170 bowls of bingsu (3 toppings of choice) + 100pcs Mini Dubai Chewy Cookie" },
  { name: "It's a Full House!", price: 2500, pax: "100-200", mobileCart: true, recommended: true,
    serves: "Approx. 150 bowls of bingsu (3 toppings of choice) + 80pcs Mini Croffles + 100pcs Mini Dubai Chewy Cookie" },
];

// Lists below match Rainey's Microsoft Form (Dec 2026).
export const FLAVOURS = [
  "Roasted Soybean Oolong",
  "White Peach Oolong",
  "Kumquat Jasmine",
  "Thai Milk Tea",
  "Mango",
  "Tiramisu",
  "Soya Bean",
];
// Flavours that cost extra (shown with a * and a note).
export const SURCHARGE_FLAVOURS = ["Tiramisu"];
export const MAX_FLAVOURS = 2; // 1 included, 2nd flavour +RM250
export const EXTRA_FLAVOUR_PRICE = 250;

export const TOPPINGS = [
  "Brown Sugar Jelly",
  "White Sugar Jelly",
  "Peach Popping Boba",
  "Passionfruit Popping Boba",
  "Lychee Popping Boba",
  "Water Chestnut Popping Boba",
  "Soybean Mochi",
  "Nata De Coco",
  "Aiyu Jelly",
  "Red Bean",
  "Butter Crisps",
  "Lotus Biscoff",
  "Cream Cheese",
  "Taroballs",
];
export const MAX_TOPPINGS = 3;
export const EXTRA_TOPPING_PRICE = 100;

export const STANDARD_SERVING_HOURS = 3;
export const EXTRA_HOUR_PRICE = 100;

export const EVENT_TYPES = [
  "Wedding",
  "Corporate event",
  "Birthday / private party",
  "Festive celebration",
  "School / community event",
  "Other",
];

// ── Catering video ─────────────────────────────────────────────────────────
// Leave both empty to hide the video section.
// Option A (recommended): a YouTube link, e.g. "https://youtu.be/abc123XYZ"
//   — upload as "Unlisted" if you don't want it on your channel's public list.
// Option B: a self-hosted .mp4 file placed in /static, e.g. "/catering.mp4"
//   — keep it under ~15 MB so the page stays fast.
export const CATERING_VIDEO_YOUTUBE_URL = "";
export const CATERING_VIDEO_MP4 = "";

// ── Booking form delivery ──────────────────────────────────────────────────
// Bookings go to HelloPagi, which saves each one under Tasks → Catering and
// posts an Accept / Reject card to Binq's HelloPagi Telegram tasks group.
// HelloPagi only accepts enquiries sent from binqdessert.com (and www.).
// If HelloPagi can't be reached, Submit falls back to opening the customer's
// email app, so no enquiry is lost. Set to "" to always use email.
export const CATERING_ENQUIRY_URL = "https://hellopagi.com/webhook/catering-enquiry/binq";
export const CATERING_EMAIL = "binqdessert@gmail.com";
