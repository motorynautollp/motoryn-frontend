// Sample blog posts. Later these will come from the admin dashboard / database:
// the admin writes a post, it is saved with the same shape as `BlogPost`, and these pages read it.

import { img } from "./data";

export type BlogCategory = "Buying Guide" | "Selling Tips" | "Maintenance" | "Premium";

/** Post body as simple blocks, so a rich-text editor in the admin can save the same structure. */
export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "image"; src: string; alt: string; caption?: string };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  cover: string;
  author: string;
  publishedAt: string; // ISO date
  body: BlogBlock[];
}

export const BLOG_CATEGORIES: BlogCategory[] = ["Buying Guide", "Selling Tips", "Maintenance", "Premium"];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "used-car-inspection-checklist",
    title: "The Complete Used Car Inspection Checklist",
    excerpt:
      "What to look at, listen for and ask about before you pay for a pre-owned car, from the bodywork to the paperwork.",
    category: "Buying Guide",
    cover: img("1541899481282-d53bffe3c35d", 1600),
    author: "Motoryn Team",
    publishedAt: "2026-12-04",
    body: [
      {
        type: "p",
        text: "A used car can be a great buy, but only if you know what you are paying for. A careful inspection takes less than an hour and can save you from expensive surprises later. Here is the checklist our team uses.",
      },
      { type: "h2", text: "1. Exterior and body" },
      {
        type: "list",
        items: [
          "Look along each panel in daylight for ripples, mismatched paint or uneven gaps, which point to past repairs.",
          "Check under the car and in the wheel arches for rust.",
          "Make sure all four tyres wear evenly. Uneven wear can mean alignment or suspension problems.",
        ],
      },
      { type: "h2", text: "2. Engine and test drive" },
      {
        type: "list",
        items: [
          "Start the engine from cold if you can. Listen for knocking, rattles or a slow start.",
          "Watch the exhaust: blue smoke burns oil, white smoke on a warm engine can mean coolant.",
          "On the drive, check that gears change smoothly, the brakes pull straight and the steering feels tight.",
        ],
      },
      {
        type: "image",
        src: img("1619682817481-e994891cd1f5", 1600),
        alt: "Pre-owned sedan ready for inspection",
        caption: "Always inspect and drive the car in daylight.",
      },
      { type: "h2", text: "3. Documents" },
      {
        type: "list",
        items: [
          "Registration Certificate (RC): the chassis and engine numbers must match the car.",
          "Valid insurance and Pollution Under Control (PUC) certificate.",
          "Service records, and a loan closure letter (NOC) if the car was financed.",
        ],
      },
      {
        type: "quote",
        text: "If something does not add up, ask. A genuine seller will always have an answer, and a document to back it.",
      },
      {
        type: "p",
        text: "Every vehicle on Motoryn lists its year, kilometres, ownership and registration upfront. Found one you like? Send an enquiry and we will arrange an inspection and test drive.",
      },
    ],
  },
  {
    slug: "how-to-get-best-price-selling-bike",
    title: "How to Get the Best Price When Selling Your Bike",
    excerpt:
      "Small things make a big difference to what buyers will pay. Prepare your bike, your papers and your photos the right way.",
    category: "Selling Tips",
    cover: img("1622185135505-2d795003994a", 1600),
    author: "Motoryn Team",
    publishedAt: "2026-11-28",
    body: [
      {
        type: "p",
        text: "Buyers decide in the first few seconds of looking at your listing. A clean bike, clear photos and complete papers tell them it has been looked after, and that is what earns a better offer.",
      },
      { type: "h2", text: "Get the bike ready" },
      {
        type: "list",
        items: [
          "Wash and polish it, including the wheels and the engine area.",
          "Fix the small things: a broken indicator, a worn grip or a loose mirror.",
          "Get a basic service done and keep the bill. It shows the bike is ready to ride.",
        ],
      },
      { type: "h2", text: "Take good photos" },
      {
        type: "list",
        items: [
          "Shoot in daylight against a plain background.",
          "Cover both sides, front, rear, the dashboard with the odometer, and the tyres.",
          "Be honest: photograph any scratches too. It builds trust and avoids haggling later.",
        ],
      },
      { type: "h2", text: "Keep your papers together" },
      {
        type: "p",
        text: "Have the RC, insurance, PUC, service book and both keys ready. If the bike was on a loan, get the NOC from your bank before you list it.",
      },
      {
        type: "p",
        text: "Want it handled for you? Use our Sell Your Vehicle form. Share the details and photos and our team will call you with an offer.",
      },
    ],
  },
  {
    slug: "premium-car-ownership-what-to-know",
    title: "Buying a Pre-Owned Luxury Car: What to Know First",
    excerpt:
      "A used luxury car offers a lot of car for the money. Here is how to budget for it and which checks matter most.",
    category: "Premium",
    cover: img("1503376780353-7e6692767b70", 1600),
    author: "Motoryn Team",
    publishedAt: "2026-11-21",
    body: [
      {
        type: "p",
        text: "Luxury cars lose a good share of their value in the first few years, which is exactly why a well-kept pre-owned one can be such a smart buy. The key is knowing what it will cost to run, not just to buy.",
      },
      { type: "h2", text: "Budget for running costs" },
      {
        type: "list",
        items: [
          "Service, parts and tyres cost more than on a regular car. Ask for an estimate of the next scheduled service.",
          "Check whether a manufacturer warranty or extended warranty is still valid.",
          "Get an insurance quote before you commit.",
        ],
      },
      { type: "h2", text: "Checks that matter most" },
      {
        type: "list",
        items: [
          "A full authorised service history, ideally with the dealer stamps.",
          "Electronics: test every screen, sensor, camera and seat function.",
          "Air suspension, if fitted: the car should sit level and rise evenly.",
        ],
      },
      {
        type: "image",
        src: img("1580273916550-e323be2ae537", 1600),
        alt: "Pre-owned performance coupe",
      },
      {
        type: "p",
        text: "Our premium collection is handpicked, and each listing shows the details you need. Browse Premium Cars or talk to our team about what you are looking for.",
      },
    ],
  },
  {
    slug: "bike-maintenance-basics",
    title: "7 Bike Maintenance Habits That Save You Money",
    excerpt:
      "A few minutes of care every week keeps your motorcycle safer, more reliable and worth more when you sell it.",
    category: "Maintenance",
    cover: img("1591637333184-19aa84b3e01f", 1600),
    author: "Motoryn Team",
    publishedAt: "2026-11-14",
    body: [
      {
        type: "p",
        text: "You do not need to be a mechanic to look after your bike. These simple habits catch problems early, before they turn into big bills.",
      },
      {
        type: "list",
        items: [
          "Check tyre pressure every week, when the tyres are cold.",
          "Clean and lube the chain every 500 to 700 km, and after riding in rain.",
          "Check the engine oil level and change it on schedule.",
          "Test both brakes before every ride and replace pads before they wear thin.",
          "Keep the battery terminals clean and tight.",
          "Check all lights and indicators regularly.",
          "Stick to the service schedule in your owner's manual, and keep every bill.",
        ],
      },
      {
        type: "quote",
        text: "A full service record is the single best thing you can show a buyer when it is time to sell.",
      },
    ],
  },
  {
    slug: "petrol-diesel-or-electric",
    title: "Petrol, Diesel or Electric: Which Used Car Suits You?",
    excerpt:
      "How far you drive, where you drive and how long you keep the car all decide which fuel type makes the most sense.",
    category: "Buying Guide",
    cover: img("1560958089-b8a1929cea89", 1600),
    author: "Motoryn Team",
    publishedAt: "2026-11-06",
    body: [
      {
        type: "p",
        text: "There is no single best fuel type. The right choice depends on how you use the car. Here is a simple way to decide.",
      },
      { type: "h2", text: "Petrol" },
      {
        type: "p",
        text: "Best for city driving and lower yearly distances. Petrol cars are usually cheaper to buy and to maintain, and they are smooth and quiet.",
      },
      { type: "h2", text: "Diesel" },
      {
        type: "p",
        text: "Best for long highway runs and high yearly distances. Diesels offer strong pulling power and good economy on the highway. Check local rules on the age of diesel vehicles in your city before you buy.",
      },
      { type: "h2", text: "Electric" },
      {
        type: "p",
        text: "Best if you can charge at home and drive mostly within the car's range. Running costs are low. On a used EV, always ask for a battery health report and check the warranty on the battery.",
      },
      {
        type: "p",
        text: "Use the fuel filter on our listings to compare cars side by side, or ask our team for advice.",
      },
    ],
  },
  {
    slug: "rc-transfer-explained",
    title: "RC Transfer Explained: A Simple Guide for Buyers and Sellers",
    excerpt:
      "Changing ownership on a vehicle's registration protects both sides. Here is how the process works and what you need.",
    category: "Selling Tips",
    cover: img("1555215695-3004980ad54e", 1600),
    author: "Motoryn Team",
    publishedAt: "2026-10-30",
    body: [
      {
        type: "p",
        text: "Until the Registration Certificate is transferred, the seller is still legally responsible for the vehicle. That is why the RC transfer should be done as soon as the sale is agreed.",
      },
      { type: "h2", text: "Documents usually needed" },
      {
        type: "list",
        items: [
          "Original RC and valid insurance.",
          "Valid PUC certificate.",
          "Signed transfer forms from the buyer and the seller (Form 29 and Form 30).",
          "ID and address proof of the buyer.",
          "NOC from the bank if the vehicle had a loan, and an NOC from the RTO if moving to another state.",
        ],
      },
      { type: "h2", text: "The steps" },
      {
        type: "list",
        items: [
          "Fill in and sign the transfer forms.",
          "Submit them with the documents at the RTO or through the online portal.",
          "Pay the transfer fee.",
          "The new RC is issued in the buyer's name.",
        ],
      },
      {
        type: "p",
        text: "Requirements can vary from state to state, so check with your local RTO. When you buy or sell through Motoryn, our team guides you through the paperwork.",
      },
    ],
  },
];

export const findPost = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);

/** Newest first. */
export const sortedPosts = () => [...BLOG_POSTS].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export const formatPostDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

/** Rough reading time at ~200 words per minute. */
export function readingMinutes(post: BlogPost) {
  const words = post.body
    .map((b) => (b.type === "list" ? b.items.join(" ") : b.type === "image" ? "" : b.text))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

/** Same category first, then the newest of the rest. */
export const relatedPosts = (post: BlogPost, n = 3) =>
  sortedPosts()
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, n);
