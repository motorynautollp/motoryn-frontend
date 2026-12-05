// Sample data for the homepage. Later this will come from the admin dashboard / database.

export type VehicleType = "car" | "bike";
export type Segment = "used" | "premium";

export interface Vehicle {
  id: string;
  slug: string;
  type: VehicleType;
  segment: Segment;
  brand: string;
  model: string;
  variant?: string;
  year: number;
  km: number;
  fuel?: "Petrol" | "Diesel" | "CNG" | "Electric" | "Hybrid";
  transmission?: "Manual" | "Automatic";
  engineCc?: number;
  ownership: "1st Owner" | "2nd Owner" | "3rd Owner";
  price: number; // INR
  location: string;
  image: string;
  regYear?: number;
  description?: string;
  listedAt?: string; // ISO date, used for "Newest first"
  /** Uploaded photos (5 to 15). When missing, placeholder views are built from `image`. */
  gallery?: string[];
}

export const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Used Cars", href: "/used-cars" },
  { label: "Used Bikes", href: "/used-bikes" },
  { label: "Premium Cars", href: "/premium-cars" },
  { label: "Premium Bikes", href: "/premium-bikes" },
  { label: "Sell Your Vehicle", href: "/sell-your-vehicle" },
  { label: "About Us", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export const CATEGORIES = [
  {
    title: "Used Cars",
    tagline: "Certified pre-owned cars for every budget",
    href: "/used-cars",
    image: img("1552519507-da3b142c6e3d", 900),
    count: "120+",
  },
  {
    title: "Used Bikes",
    tagline: "Reliable pre-owned bikes, ready to ride",
    href: "/used-bikes",
    image: img("1591637333184-19aa84b3e01f", 900),
    count: "85+",
  },
  {
    title: "Premium Cars",
    tagline: "Luxury & performance, handpicked",
    href: "/premium-cars",
    image: img("1583121274602-3e2820c69888", 900),
    count: "40+",
    premium: true,
  },
  {
    title: "Premium Bikes",
    tagline: "Superbikes & premium motorcycles",
    href: "/premium-bikes",
    image: img("1568772585407-9361f9bf3a87", 900),
    count: "30+",
    premium: true,
  },
];

export const BRANDS = {
  car: ["Audi", "BMW", "Chevrolet", "Ford", "Honda", "Hyundai", "Mahindra", "Maruti Suzuki", "Mercedes-Benz", "Porsche", "Tata", "Toyota"],
  bike: ["Bajaj", "BMW Motorrad", "Ducati", "Harley-Davidson", "Honda", "Kawasaki", "KTM", "Royal Enfield", "Suzuki", "Triumph", "TVS", "Yamaha"],
};

export const BUDGETS = [
  { label: "Under ₹1 Lakh", value: "0-100000" },
  { label: "₹1 – 5 Lakh", value: "100000-500000" },
  { label: "₹5 – 10 Lakh", value: "500000-1000000" },
  { label: "₹10 – 25 Lakh", value: "1000000-2500000" },
  { label: "₹25 – 50 Lakh", value: "2500000-5000000" },
  { label: "Above ₹50 Lakh", value: "5000000-" },
];

export const CONTACT = {
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsapp: "https://wa.me/919876543210",
  email: "hello@motoryn.com",
  address: "Motoryn Showroom, Main Road, Your City",
  // Placeholder hours: replace with the real showroom timings
  hours: [
    { days: "Monday to Saturday", time: "10:00 AM to 8:00 PM" },
    { days: "Sunday", time: "11:00 AM to 5:00 PM" },
  ],
};

export const mapsUrl = (address = CONTACT.address) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

/** Keyless Google Maps embed for an <iframe>. */
export const mapsEmbedUrl = (address = CONTACT.address) =>
  `https://www.google.com/maps?q=${encodeURIComponent(address)}&z=15&output=embed`;

export function formatPrice(inr: number) {
  if (inr >= 10000000) return `₹${(inr / 10000000).toFixed(2).replace(/\.?0+$/, "")} Cr`;
  if (inr >= 100000) return `₹${(inr / 100000).toFixed(2).replace(/\.?0+$/, "")} Lakh`;
  return `₹${inr.toLocaleString("en-IN")}`;
}

export const formatKm = (km: number) => `${km.toLocaleString("en-IN")} km`;

/* ---------- Car inventory (sample): used + premium ---------- */

type StockInput = Omit<Vehicle, "type" | "segment" | "image"> & { photo: string; segment?: Segment };

const usedCar = (v: StockInput): Vehicle => {
  const { photo, ...rest } = v;
  return { segment: "used", ...rest, type: "car", image: img(photo, 900) };
};

export const CARS: Vehicle[] = [
  usedCar({
    id: "uc-1", slug: "volkswagen-polo-highline-2017", photo: "1541899481282-d53bffe3c35d",
    brand: "Volkswagen", model: "Polo", variant: "1.2 Highline", year: 2017, regYear: 2017, km: 68000,
    fuel: "Petrol", transmission: "Manual", ownership: "2nd Owner", price: 475000, location: "Bengaluru",
    listedAt: "2026-12-04",
    description: "Well-kept city hatch with full service history, new tyres and a fresh battery. Ideal first car.",
  }),
  usedCar({
    id: "uc-2", slug: "fiat-500-lounge-2016", photo: "1549317661-bd32c8ce0db2",
    brand: "Fiat", model: "500", variant: "Lounge", year: 2016, regYear: 2016, km: 41000,
    fuel: "Petrol", transmission: "Manual", ownership: "2nd Owner", price: 460000, location: "Pune",
    listedAt: "2026-11-21",
    description: "Iconic retro styling in baby blue. Garage parked, low running, panoramic glass roof.",
  }),
  usedCar({
    id: "uc-3", slug: "toyota-corolla-altis-vl-2018", photo: "1619682817481-e994891cd1f5",
    brand: "Toyota", model: "Corolla Altis", variant: "1.8 VL CVT", year: 2018, regYear: 2018, km: 52000,
    fuel: "Petrol", transmission: "Automatic", ownership: "1st Owner", price: 1150000, location: "Delhi",
    listedAt: "2026-12-02",
    description: "Top-spec Altis with leather seats and sunroof. Toyota-serviced, insurance valid till 2027.",
  }),
  usedCar({
    id: "uc-4", slug: "ford-endeavour-titanium-4x4-2019", photo: "1533473359331-0135ef1b58bf",
    brand: "Ford", model: "Endeavour", variant: "3.2 Titanium 4x4", year: 2019, regYear: 2019, km: 84000,
    fuel: "Diesel", transmission: "Automatic", ownership: "2nd Owner", price: 2790000, location: "Jaipur",
    listedAt: "2026-11-28",
    description: "Seven-seat 4x4 with terrain management. Highway driven, recently serviced with new brake pads.",
  }),
  usedCar({
    id: "uc-5", slug: "bmw-430i-coupe-2019", photo: "1502877338535-766e1452684a",
    brand: "BMW", model: "4 Series", variant: "430i Coupe M Sport", year: 2019, regYear: 2020, km: 34000,
    fuel: "Petrol", transmission: "Automatic", ownership: "1st Owner", price: 3800000, location: "Mumbai",
    listedAt: "2026-12-05",
    description: "Estoril Blue coupe with M Sport package, adaptive LED lights and BSI valid until 2027.",
  }),
  usedCar({
    id: "uc-6", slug: "bmw-530d-m-sport-2018", photo: "1555215695-3004980ad54e",
    brand: "BMW", model: "5 Series", variant: "530d M Sport", year: 2018, regYear: 2018, km: 61000,
    fuel: "Diesel", transmission: "Automatic", ownership: "1st Owner", price: 4200000, location: "Hyderabad",
    listedAt: "2026-11-18",
    description: "Executive sedan with powerful inline-six diesel, gesture control and Harman Kardon audio.",
  }),
  usedCar({
    id: "uc-7", slug: "mercedes-benz-c300-coupe-2019", photo: "1590362891991-f776e747a588",
    brand: "Mercedes-Benz", model: "C-Class", variant: "C 300 Coupe", year: 2019, regYear: 2019, km: 29000,
    fuel: "Petrol", transmission: "Automatic", ownership: "1st Owner", price: 3950000, location: "Chandigarh",
    listedAt: "2026-11-30",
    description: "Low-mileage coupe in Polar White with AMG Line styling and Burmester sound system.",
  }),
  usedCar({
    id: "uc-8", slug: "audi-a6-45-tfsi-2020", photo: "1606664515524-ed2f786a0bd6",
    brand: "Audi", model: "A6", variant: "45 TFSI Technology", year: 2020, regYear: 2020, km: 33000,
    fuel: "Petrol", transmission: "Automatic", ownership: "1st Owner", price: 4250000, location: "Bengaluru",
    listedAt: "2026-12-03",
    description: "Mythos Black A6 with virtual cockpit, matrix LEDs and extended warranty in place.",
  }),
  usedCar({
    id: "uc-9", slug: "land-rover-range-rover-sport-hse-2017", photo: "1563720223185-11003d516935",
    brand: "Land Rover", model: "Range Rover Sport", variant: "3.0 SDV6 HSE", year: 2017, regYear: 2017, km: 72000,
    fuel: "Diesel", transmission: "Automatic", ownership: "2nd Owner", price: 5800000, location: "Delhi",
    listedAt: "2026-11-15",
    description: "Commanding luxury SUV with air suspension, Meridian audio and full dealer service record.",
  }),
  usedCar({
    id: "uc-10", slug: "tesla-model-3-long-range-2022", photo: "1560958089-b8a1929cea89",
    brand: "Tesla", model: "Model 3", variant: "Long Range AWD", year: 2022, regYear: 2023, km: 18000,
    fuel: "Electric", transmission: "Automatic", ownership: "1st Owner", price: 4500000, location: "Mumbai",
    listedAt: "2026-12-01",
    description: "Imported dual-motor EV with Autopilot, glass roof and home charger included in the sale.",
  }),
  usedCar({
    id: "uc-11", slug: "chevrolet-camaro-ss-2019", photo: "1552519507-da3b142c6e3d",
    brand: "Chevrolet", model: "Camaro", variant: "SS", year: 2019, regYear: 2019, km: 32000,
    fuel: "Petrol", transmission: "Automatic", ownership: "2nd Owner", price: 4250000, location: "Bengaluru",
    listedAt: "2026-11-25",
    description: "V8 muscle in Riverside Blue. Dual-mode exhaust, Brembo brakes and clean import papers.",
  }),
  usedCar({
    id: "uc-12", slug: "ford-mustang-gt-2018", photo: "1494976388531-d1058494cdd8",
    brand: "Ford", model: "Mustang", variant: "GT 5.0", year: 2018, regYear: 2018, km: 41000,
    fuel: "Petrol", transmission: "Automatic", ownership: "2nd Owner", price: 5200000, location: "Chennai",
    listedAt: "2026-11-20",
    description: "Factory-fitted Mustang GT with the 5.0 Coyote V8, launch control and selectable drive modes.",
  }),
  usedCar({
    id: "uc-13", segment: "premium", slug: "bmw-m4-competition-2018", photo: "1580273916550-e323be2ae537",
    brand: "BMW", model: "M4", variant: "Competition", year: 2018, regYear: 2018, km: 27000,
    fuel: "Petrol", transmission: "Automatic", ownership: "2nd Owner", price: 7800000, location: "Mumbai",
    listedAt: "2026-11-10",
    description: "Twin-turbo straight-six with carbon roof, M seats and adaptive suspension. Never tracked.",
  }),
  usedCar({
    id: "uc-14", slug: "tesla-model-3-standard-2021", photo: "1606016159991-dfe4f2746ad5",
    brand: "Tesla", model: "Model 3", variant: "Standard Range Plus", year: 2021, regYear: 2021, km: 26000,
    fuel: "Electric", transmission: "Automatic", ownership: "1st Owner", price: 3900000, location: "Pune",
    listedAt: "2026-11-27",
    description: "Efficient single-motor EV with over 400 km real-world range and battery health report.",
  }),
  usedCar({
    id: "pc-1", segment: "premium", slug: "porsche-panamera-4s-2021", photo: "1503376780353-7e6692767b70",
    brand: "Porsche", model: "Panamera", variant: "4S", year: 2021, regYear: 2021, km: 18500,
    fuel: "Petrol", transmission: "Automatic", ownership: "1st Owner", price: 16500000, location: "Mumbai",
    listedAt: "2026-12-04",
    description: "Jet Black Panamera 4S with Sport Chrono, air suspension and sports exhaust. Porsche Approved warranty.",
  }),
  usedCar({
    id: "pc-2", segment: "premium", slug: "mercedes-amg-gt-r-2020", photo: "1617814076367-b759c7d7e738",
    brand: "Mercedes-AMG", model: "GT R", year: 2020, regYear: 2020, km: 14800,
    fuel: "Petrol", transmission: "Automatic", ownership: "1st Owner", price: 18900000, location: "Delhi",
    listedAt: "2026-11-29",
    description: "Hand-built 4.0 V8 biturbo with rear-wheel steering and AMG track pace. Magno Night Black.",
  }),
  usedCar({
    id: "pc-3", segment: "premium", slug: "mercedes-amg-gt-s-2019", photo: "1605559424843-9e4c228bf1c2",
    brand: "Mercedes-AMG", model: "GT", variant: "S", year: 2019, regYear: 2019, km: 21000,
    fuel: "Petrol", transmission: "Automatic", ownership: "2nd Owner", price: 13500000, location: "Bengaluru",
    listedAt: "2026-11-21",
    description: "Solarbeam Yellow GT S with performance exhaust, carbon trim and Burmester audio.",
  }),
  usedCar({
    id: "pc-4", segment: "premium", slug: "lamborghini-huracan-evo-2020", photo: "1511919884226-fd3cad34687c",
    brand: "Lamborghini", model: "Huracán", variant: "EVO", year: 2020, regYear: 2020, km: 9800,
    fuel: "Petrol", transmission: "Automatic", ownership: "1st Owner", price: 29500000, location: "Mumbai",
    listedAt: "2026-12-05",
    description: "Naturally aspirated V10 in Giallo Inti with lifting system and full Lamborghini service history.",
  }),
  usedCar({
    id: "pc-5", segment: "premium", slug: "mclaren-720s-2019", photo: "1542362567-b07e54358753",
    brand: "McLaren", model: "720S", variant: "Performance", year: 2019, regYear: 2019, km: 12500,
    fuel: "Petrol", transmission: "Automatic", ownership: "1st Owner", price: 39000000, location: "Hyderabad",
    listedAt: "2026-11-26",
    description: "Dihedral-door supercar with 720 PS twin-turbo V8, carbon pack and Bowers & Wilkins audio.",
  }),
];

/* ---------- Bike inventory (sample): used + premium ---------- */

const usedBike = (v: StockInput): Vehicle => {
  const { photo, ...rest } = v;
  return { segment: "used", ...rest, type: "bike", image: img(photo, 900) };
};

export const BIKES: Vehicle[] = [
  usedBike({
    id: "ub-1", slug: "royal-enfield-classic-350-2016", photo: "1622185135505-2d795003994a",
    brand: "Royal Enfield", model: "Classic 350", year: 2016, regYear: 2016, km: 52000, engineCc: 349,
    ownership: "3rd Owner", price: 95000, location: "Jaipur", listedAt: "2026-12-03",
    description: "Timeless thumper in maroon with crash guards and touring seat. RC and insurance in order.",
  }),
  usedBike({
    id: "ub-2", slug: "ktm-rc-390-2019", photo: "1449426468159-d96dbf08f19f",
    brand: "KTM", model: "RC 390", year: 2019, regYear: 2019, km: 24000, engineCc: 373,
    ownership: "2nd Owner", price: 195000, location: "Bengaluru", listedAt: "2026-12-05",
    description: "Track-bred single with ABS and slipper clutch. New chain set and front tyre fitted last month.",
  }),
  usedBike({
    id: "ub-3", slug: "yamaha-yzf-r3-2021", photo: "1619771914272-e3c1ba17ba4d",
    brand: "Yamaha", model: "YZF-R3", year: 2021, regYear: 2021, km: 14500, engineCc: 321,
    ownership: "1st Owner", price: 320000, location: "Pune", listedAt: "2026-11-29",
    description: "Smooth parallel-twin in racing white and red. Authorised service record, never raced.",
  }),
  usedBike({
    id: "ub-4", slug: "ktm-790-duke-2021", photo: "1591637333184-19aa84b3e01f",
    brand: "KTM", model: "790 Duke", year: 2021, regYear: 2021, km: 12400, engineCc: 799,
    ownership: "1st Owner", price: 685000, location: "Hyderabad", listedAt: "2026-12-02",
    description: "The Scalpel with quickshifter, cornering ABS and ride modes. Garage kept, stock exhaust.",
  }),
  usedBike({
    id: "ub-5", slug: "harley-davidson-iron-883-2018", photo: "1558980664-769d59546b3d",
    brand: "Harley-Davidson", model: "Iron 883", year: 2018, regYear: 2018, km: 18500, engineCc: 883,
    ownership: "2nd Owner", price: 640000, location: "Delhi", listedAt: "2026-11-24",
    description: "Dark Custom Sportster with Screamin' Eagle intake and solo seat. Pure V-twin character.",
  }),
  usedBike({
    id: "ub-6", slug: "triumph-bonneville-bobber-2019", photo: "1558981806-ec527fa84c39",
    brand: "Triumph", model: "Bonneville Bobber", year: 2019, regYear: 2019, km: 16000, engineCc: 1200,
    ownership: "1st Owner", price: 980000, location: "Goa", listedAt: "2026-11-19",
    description: "Floating solo seat, torquey 1200 twin and cruise control. Coastal ridden, rust-free.",
  }),
  usedBike({
    id: "ub-7", slug: "kawasaki-ninja-zx-6r-2022", photo: "1599819811279-d5ad9cccf838",
    brand: "Kawasaki", model: "Ninja ZX-6R", year: 2022, regYear: 2022, km: 6800, engineCc: 636,
    ownership: "1st Owner", price: 1040000, location: "Chennai", listedAt: "2026-12-01",
    description: "Lime Green supersport with quickshifter and traction control. Under 7,000 km on the clock.",
  }),
  usedBike({
    id: "ub-8", slug: "yamaha-yzf-r6-2019", photo: "1609630875171-b1321377ee65",
    brand: "Yamaha", model: "YZF-R6", year: 2019, regYear: 2019, km: 13000, engineCc: 599,
    ownership: "2nd Owner", price: 1190000, location: "Bengaluru", listedAt: "2026-11-26",
    description: "60th Anniversary yellow livery. Screaming inline-four, Öhlins steering damper fitted.",
  }),
  usedBike({
    id: "ub-9", segment: "premium", slug: "kawasaki-ninja-zx-10r-2019", photo: "1580310614729-ccd69652491d",
    brand: "Kawasaki", model: "Ninja ZX-10R", year: 2019, regYear: 2019, km: 15000, engineCc: 998,
    ownership: "2nd Owner", price: 1320000, location: "Delhi", listedAt: "2026-11-22",
    description: "KRT edition litre bike with launch control and cornering management. Stock and unmodified.",
  }),
  usedBike({
    id: "ub-10", segment: "premium", slug: "ducati-supersport-950-s-2021", photo: "1568772585407-9361f9bf3a87",
    brand: "Ducati", model: "SuperSport 950", variant: "S", year: 2021, regYear: 2021, km: 8500, engineCc: 937,
    ownership: "1st Owner", price: 1375000, location: "Mumbai", listedAt: "2026-11-30",
    description: "Sport-touring Ducati with Öhlins suspension and quickshifter. Desmo service done.",
  }),
  usedBike({
    id: "ub-11", segment: "premium", slug: "yamaha-yzf-r1-2018", photo: "1547549082-6bc09f2049ae",
    brand: "Yamaha", model: "YZF-R1", year: 2018, regYear: 2018, km: 21000, engineCc: 998,
    ownership: "2nd Owner", price: 1490000, location: "Mumbai", listedAt: "2026-11-17",
    description: "Crossplane inline-four superbike with full electronics suite. Midnight Blue paint.",
  }),
  usedBike({
    id: "ub-12", slug: "harley-davidson-livewire-2020", photo: "1558981403-c5f9899a28bc",
    brand: "Harley-Davidson", model: "LiveWire", year: 2020, regYear: 2020, km: 9000, fuel: "Electric",
    ownership: "1st Owner", price: 1850000, location: "Mumbai", listedAt: "2026-11-28",
    description: "Harley's all-electric motorcycle. Instant torque, 0 to 100 in 3 seconds, charger included.",
  }),
  usedBike({
    id: "ub-13", segment: "premium", slug: "ducati-panigale-v4-2020", photo: "1615172282427-9a57ef2d142e",
    brand: "Ducati", model: "Panigale V4", year: 2020, regYear: 2020, km: 7200, engineCc: 1103,
    ownership: "1st Owner", price: 2150000, location: "Chandigarh", listedAt: "2026-12-04",
    description: "Desmosedici Stradale V4 in Ducati Red. Akrapovič slip-on, original exhaust included.",
  }),
];

/** Every vehicle in stock: cars + bikes, used + premium. */
export const ALL_VEHICLES: Vehicle[] = [...CARS, ...BIKES];

/** Homepage "Featured Vehicles", picked from stock so every card links to a real detail page. */
export const FEATURED: Vehicle[] = [
  "porsche-panamera-4s-2021",
  "chevrolet-camaro-ss-2019",
  "ducati-panigale-v4-2020",
  "mercedes-amg-gt-r-2020",
  "ktm-790-duke-2021",
  "ford-mustang-gt-2018",
].map((slug) => ALL_VEHICLES.find((v) => v.slug === slug)!);

/* ---------- Detail page helpers ---------- */

export const MIN_PHOTOS = 5;
export const MAX_PHOTOS = 15;

export const categoryPath = (v: Pick<Vehicle, "type" | "segment">) =>
  `${v.segment}-${v.type === "car" ? "cars" : "bikes"}`;

export const vehicleUrl = (v: Vehicle) => `/${categoryPath(v)}/${v.slug}`;

export const vehicleTitle = (v: Vehicle) => `${v.year} ${v.brand} ${v.model}${v.variant ? ` ${v.variant}` : ""}`;

export const findVehicle = (category: string, slug: string) =>
  ALL_VEHICLES.find((v) => v.slug === slug && categoryPath(v) === category);

// Placeholder views (whole vehicle + close-up crops of the same photo) until real photos are uploaded
const PLACEHOLDER_VIEWS = [
  "",
  "&crop=focalpoint&fp-x=0.5&fp-y=0.55&fp-z=1.4",
  "&crop=focalpoint&fp-x=0.3&fp-y=0.6&fp-z=2",
  "&crop=focalpoint&fp-x=0.7&fp-y=0.6&fp-z=2",
  "&crop=focalpoint&fp-x=0.4&fp-y=0.5&fp-z=1.7",
  "&crop=focalpoint&fp-x=0.6&fp-y=0.5&fp-z=1.7",
  "&crop=focalpoint&fp-x=0.25&fp-y=0.65&fp-z=2.6",
  "&crop=focalpoint&fp-x=0.75&fp-y=0.65&fp-z=2.6",
];

/** 5 to 15 photos for a vehicle. */
export function vehiclePhotos(v: Vehicle): string[] {
  if (v.gallery && v.gallery.length >= MIN_PHOTOS) return v.gallery.slice(0, MAX_PHOTOS);
  const base = v.image.split("?")[0];
  return PLACEHOLDER_VIEWS.map((q) => `${base}?auto=format&fit=crop&w=1600&h=1000&q=80${q}`);
}

/** Same type and category, closest in price. */
export const similarVehicles = (v: Vehicle, n = 3) =>
  ALL_VEHICLES.filter((x) => x.id !== v.id && x.type === v.type && x.segment === v.segment)
    .sort((a, b) => Math.abs(a.price - v.price) - Math.abs(b.price - v.price))
    .slice(0, n);
