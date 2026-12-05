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

export const FEATURED: Vehicle[] = [
  {
    id: "1",
    slug: "porsche-911-carrera-2021",
    type: "car",
    segment: "premium",
    brand: "Porsche",
    model: "911",
    variant: "Carrera S",
    year: 2021,
    km: 18500,
    fuel: "Petrol",
    transmission: "Automatic",
    ownership: "1st Owner",
    price: 16500000,
    location: "Mumbai",
    image: img("1503376780353-7e6692767b70", 900),
  },
  {
    id: "2",
    slug: "chevrolet-camaro-ss-2019",
    type: "car",
    segment: "used",
    brand: "Chevrolet",
    model: "Camaro",
    variant: "SS",
    year: 2019,
    km: 32000,
    fuel: "Petrol",
    transmission: "Automatic",
    ownership: "2nd Owner",
    price: 4250000,
    location: "Bengaluru",
    image: img("1552519507-da3b142c6e3d", 900),
  },
  {
    id: "3",
    slug: "yamaha-yzf-r6-2020",
    type: "bike",
    segment: "premium",
    brand: "Yamaha",
    model: "YZF-R6",
    year: 2020,
    km: 9200,
    engineCc: 599,
    ownership: "1st Owner",
    price: 1450000,
    location: "Pune",
    image: img("1609630875171-b1321377ee65", 900),
  },
  {
    id: "4",
    slug: "mercedes-amg-gt-r-2020",
    type: "car",
    segment: "premium",
    brand: "Mercedes-AMG",
    model: "GT R",
    year: 2020,
    km: 14800,
    fuel: "Petrol",
    transmission: "Automatic",
    ownership: "1st Owner",
    price: 18900000,
    location: "Delhi",
    image: img("1617814076367-b759c7d7e738", 900),
  },
  {
    id: "5",
    slug: "ktm-790-duke-2021",
    type: "bike",
    segment: "used",
    brand: "KTM",
    model: "790 Duke",
    year: 2021,
    km: 12400,
    engineCc: 799,
    ownership: "1st Owner",
    price: 685000,
    location: "Hyderabad",
    image: img("1591637333184-19aa84b3e01f", 900),
  },
  {
    id: "6",
    slug: "ford-mustang-gt-2018",
    type: "car",
    segment: "used",
    brand: "Ford",
    model: "Mustang",
    variant: "GT 5.0",
    year: 2018,
    km: 41000,
    fuel: "Petrol",
    transmission: "Automatic",
    ownership: "2nd Owner",
    price: 5200000,
    location: "Chennai",
    image: img("1494976388531-d1058494cdd8", 900),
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
};

export function formatPrice(inr: number) {
  if (inr >= 10000000) return `₹${(inr / 10000000).toFixed(2).replace(/\.?0+$/, "")} Cr`;
  if (inr >= 100000) return `₹${(inr / 100000).toFixed(2).replace(/\.?0+$/, "")} Lakh`;
  return `₹${inr.toLocaleString("en-IN")}`;
}

export const formatKm = (km: number) => `${km.toLocaleString("en-IN")} km`;
