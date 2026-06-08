import { Category, Order, Product, Seller } from "./types";
import generatedProductsData from "./generated-products.json";
import newUploadProductsData from "./new-upload-products.json";

export const categories: Category[] = [
  { id: "electronics", name: "Electronics", slug: "electronics", description: "Premium devices, audio, cameras, and smart essentials.", icon: "Zap", productCount: 1240 },
  { id: "fashion", name: "Fashion", slug: "fashion", description: "Refined daily wear, shoes, watches, and accessories.", icon: "Shirt", productCount: 2140 },
  { id: "beauty", name: "Beauty", slug: "beauty", description: "Skin care, fragrance, grooming, and clean beauty.", icon: "Sparkles", productCount: 820 },
  { id: "home", name: "Home & Living", slug: "home-living", description: "Calm home goods, decor, bedding, and lighting.", icon: "Home", productCount: 965 },
  { id: "furniture", name: "Furniture", slug: "furniture", description: "Modular furniture for modern homes and offices.", icon: "Armchair", productCount: 430 },
  { id: "kitchen", name: "Kitchen", slug: "kitchen", description: "Appliances, cookware, storage, and dining.", icon: "CookingPot", productCount: 710 },
  { id: "grocery", name: "Grocery", slug: "grocery", description: "Pantry staples, snacks, coffee, and household basics.", icon: "ShoppingBasket", productCount: 1330 },
  { id: "books", name: "Books", slug: "books", description: "Business, design, fiction, manga, and learning.", icon: "BookOpen", productCount: 1540 },
  { id: "sports", name: "Sports", slug: "sports", description: "Training equipment, outdoor gear, and wellness products.", icon: "Dumbbell", productCount: 590 },
  { id: "toys", name: "Toys", slug: "toys", description: "STEM toys, collectibles, puzzles, and gifts.", icon: "Puzzle", productCount: 460 },
  { id: "baby-kids", name: "Baby & Kids", slug: "baby-kids", description: "Children's fashion, feeding, travel, nursery, and daily essentials.", icon: "Baby", productCount: 62 },
  { id: "automotive", name: "Automotive", slug: "automotive", description: "Cars, motorcycles, vehicle care, tools, safety, and accessories.", icon: "Car", productCount: 43 },
  { id: "office", name: "Office Supplies", slug: "office-supplies", description: "Workstations, stationery, productivity, and storage.", icon: "BriefcaseBusiness", productCount: 680 },
  { id: "pets", name: "Pet Supplies", slug: "pet-supplies", description: "Food, grooming, toys, beds, and health essentials.", icon: "Heart", productCount: 520 },
  { id: "women", name: "Women's Fashion", slug: "womens-fashion", description: "Women's dresses, tops, footwear, bags, and seasonal collections.", icon: "Shirt", productCount: 780 },
  { id: "health", name: "Health Products", slug: "health-products", description: "Fitness, wellness, personal care, and supplements.", icon: "ShieldCheck", productCount: 745 },
  { id: "luxury", name: "Luxury Products", slug: "luxury-products", description: "Curated designer pieces, watches, and gifting.", icon: "Gem", productCount: 210 },
  { id: "mobile-accessories", name: "Mobile Accessories", slug: "mobile-accessories", description: "Cases, chargers, power banks, lenses, and mounts.", icon: "Smartphone", productCount: 940 },
  { id: "computer-accessories", name: "Computer Accessories", slug: "computer-accessories", description: "Keyboards, monitors, docks, mice, and storage.", icon: "Monitor", productCount: 880 }
];

export const sellers: Seller[] = [
  { id: "s1", name: "Tokyo Standard Goods", slug: "tokyo-standard-goods", verified: true, rating: 4.9, sales: 48210, responseRate: "99%", joined: "2021", location: "Tokyo partner warehouse" },
  { id: "s2", name: "Northline Electronics", slug: "northline-electronics", verified: true, rating: 4.8, sales: 30540, responseRate: "98%", joined: "2020", location: "Singapore fulfillment hub" },
  { id: "s3", name: "Maison Kirei", slug: "maison-kirei", verified: true, rating: 4.7, sales: 17420, responseRate: "97%", joined: "2022", location: "Osaka quality partner" },
  { id: "s4", name: "Urban Craft Market", slug: "urban-craft-market", verified: false, rating: 4.5, sales: 6210, responseRate: "94%", joined: "2024", location: "Bengaluru seller center" }
];

const image = (id: string, query: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85&${query}`;

const legacyDemoProducts: Product[] = [
  {
    id: "p1",
    sku: "NEX-EL-1001",
    name: "AeroBook Pro 14 Intel Core Ultra 7, 32GB RAM, 1TB SSD",
    slug: "aerobook-pro-14-core-ultra",
    brand: "Aero",
    categoryId: "electronics",
    subcategory: "Laptops",
    sellerId: "s2",
    description: "A thin productivity laptop with a color-accurate display, long battery life, and quiet thermal design for professional work.",
    price: 1499,
    discountPrice: 1299,
    taxRate: 0.08,
    stockQuantity: 42,
    status: "approved",
    images: [
      { id: "p1-main", type: "main", url: image("photo-1496181133206-80ce9b88a853", "ixid=M3wz"), alt: "Silver laptop on clean desk" },
      { id: "p1-gallery", type: "gallery", url: image("photo-1517336714731-489689fd1ca8", "ixid=M3wz"), alt: "Open laptop side angle" },
      { id: "p1-lifestyle", type: "lifestyle", url: image("photo-1516321318423-f06f85e504b3", "ixid=M3wz"), alt: "Laptop workspace lifestyle" }
    ],
    variants: [
      { id: "p1-v1", label: "Memory", value: "16GB / 512GB", stock: 18 },
      { id: "p1-v2", label: "Memory", value: "32GB / 1TB", stock: 24 }
    ],
    colors: ["Silver", "Graphite"],
    sizes: ["14 inch"],
    specifications: {
      Processor: "Intel Core Ultra 7",
      Memory: "32GB LPDDR5X",
      Storage: "1TB NVMe SSD",
      Display: "14 inch 2.8K anti-glare",
      Battery: "Up to 16 hours"
    },
    weight: "1.24 kg",
    dimensions: "312 x 221 x 15 mm",
    warranty: "2 year international warranty",
    returnEligible: true,
    rating: 4.8,
    reviewCount: 1842,
    tags: ["best-seller", "programming", "premium"],
    createdAt: "2026-03-11"
  },
  {
    id: "p2",
    sku: "NEX-MA-2208",
    name: "Kanso MagSafe Power Bank 10000mAh with USB-C Fast Charge",
    slug: "kanso-magsafe-power-bank",
    brand: "Kanso",
    categoryId: "mobile-accessories",
    subcategory: "Power Banks",
    sellerId: "s1",
    description: "Compact magnetic power bank with pass-through charging, temperature protection, and premium matte finish.",
    price: 79,
    discountPrice: 59,
    taxRate: 0.06,
    stockQuantity: 188,
    status: "approved",
    images: [
      { id: "p2-main", type: "main", url: image("photo-1609091839311-d5365f9ff1c5", "ixid=M3wz"), alt: "Wireless charger and phone" },
      { id: "p2-gallery", type: "gallery", url: image("photo-1583394838336-acd977736f90", "ixid=M3wz"), alt: "Charging accessory close up" }
    ],
    variants: [
      { id: "p2-v1", label: "Capacity", value: "5000mAh", stock: 60 },
      { id: "p2-v2", label: "Capacity", value: "10000mAh", stock: 128 }
    ],
    colors: ["White", "Black", "Sage"],
    sizes: ["Compact"],
    specifications: {
      Capacity: "10000mAh",
      Output: "20W USB-C PD",
      Safety: "Thermal and short-circuit protection",
      Compatibility: "MagSafe and Qi devices"
    },
    weight: "218 g",
    dimensions: "106 x 68 x 18 mm",
    warranty: "1 year replacement warranty",
    returnEligible: true,
    rating: 4.7,
    reviewCount: 923,
    tags: ["deal", "mobile", "travel"],
    createdAt: "2026-04-07"
  },
  {
    id: "p3",
    sku: "NEX-HO-4102",
    name: "Mori Linen Modular Sofa, Three Seat, Stain Resistant Fabric",
    slug: "mori-linen-modular-sofa",
    brand: "Mori",
    categoryId: "furniture",
    subcategory: "Sofas",
    sellerId: "s4",
    description: "Minimal three-seat sofa with firm support, removable covers, and modular expansion pieces.",
    price: 1199,
    discountPrice: 999,
    taxRate: 0.09,
    stockQuantity: 12,
    status: "approved",
    images: [
      { id: "p3-main", type: "main", url: image("photo-1555041469-a586c61ea9bc", "ixid=M3wz"), alt: "Modern linen sofa" },
      { id: "p3-gallery", type: "gallery", url: image("photo-1616486338812-3dadae4b4ace", "ixid=M3wz"), alt: "Living room with sofa" }
    ],
    variants: [
      { id: "p3-v1", label: "Fabric", value: "Warm Gray", stock: 6 },
      { id: "p3-v2", label: "Fabric", value: "Natural Linen", stock: 6 }
    ],
    colors: ["Warm Gray", "Natural Linen", "Charcoal"],
    sizes: ["3 Seat", "4 Seat"],
    specifications: {
      Frame: "Kiln-dried hardwood",
      Fabric: "Stain-resistant woven linen",
      Assembly: "Tool-free legs",
      Care: "Removable washable covers"
    },
    weight: "62 kg",
    dimensions: "214 x 92 x 78 cm",
    warranty: "5 year frame warranty",
    returnEligible: true,
    rating: 4.6,
    reviewCount: 411,
    tags: ["home", "new-arrival"],
    createdAt: "2026-05-04"
  },
  {
    id: "p4",
    sku: "NEX-BE-6005",
    name: "Kirei Rice Enzyme Cleanser with Ceramide Barrier Support",
    slug: "kirei-rice-enzyme-cleanser",
    brand: "Kirei",
    categoryId: "beauty",
    subcategory: "Skin Care",
    sellerId: "s3",
    description: "Gentle powder-to-foam cleanser inspired by Japanese skin-care rituals, made for daily brightening and barrier care.",
    price: 34,
    discountPrice: 28,
    taxRate: 0.05,
    stockQuantity: 320,
    status: "approved",
    images: [
      { id: "p4-main", type: "main", url: image("photo-1556228720-195a672e8a03", "ixid=M3wz"), alt: "Clean skin care bottles" },
      { id: "p4-gallery", type: "gallery", url: image("photo-1596462502278-27bfdc403348", "ixid=M3wz"), alt: "Beauty product flat lay" }
    ],
    variants: [
      { id: "p4-v1", label: "Size", value: "60g", stock: 180 },
      { id: "p4-v2", label: "Size", value: "120g", stock: 140 }
    ],
    colors: ["Original"],
    sizes: ["60g", "120g"],
    specifications: {
      SkinType: "All skin types",
      KeyIngredients: "Rice enzyme, ceramide, amino acids",
      Texture: "Powder to soft foam",
      Fragrance: "Fragrance free"
    },
    weight: "120 g",
    dimensions: "55 x 55 x 140 mm",
    warranty: "Quality sealed product",
    returnEligible: false,
    rating: 4.9,
    reviewCount: 1280,
    tags: ["best-seller", "beauty", "clean"],
    createdAt: "2026-02-19"
  },
  {
    id: "p5",
    sku: "NEX-KI-3301",
    name: "Hikari Smart Induction Cooker with Precision Temperature Control",
    slug: "hikari-smart-induction-cooker",
    brand: "Hikari",
    categoryId: "kitchen",
    subcategory: "Appliances",
    sellerId: "s1",
    description: "Slim induction cooker with safety lock, timer presets, and precise low-heat cooking for everyday meals.",
    price: 169,
    discountPrice: 139,
    taxRate: 0.07,
    stockQuantity: 67,
    status: "approved",
    images: [
      { id: "p5-main", type: "main", url: image("photo-1556911220-bff31c812dba", "ixid=M3wz"), alt: "Modern kitchen countertop" },
      { id: "p5-gallery", type: "gallery", url: image("photo-1556910103-1c02745aae4d", "ixid=M3wz"), alt: "Cooking appliance in kitchen" }
    ],
    variants: [
      { id: "p5-v1", label: "Model", value: "Single Zone", stock: 67 }
    ],
    colors: ["Black"],
    sizes: ["Single Zone"],
    specifications: {
      Power: "1800W",
      Controls: "Touch panel",
      Safety: "Child lock and auto shutoff",
      Presets: "8 cooking modes"
    },
    weight: "2.4 kg",
    dimensions: "320 x 280 x 44 mm",
    warranty: "2 year service warranty",
    returnEligible: true,
    rating: 4.5,
    reviewCount: 531,
    tags: ["deal", "kitchen"],
    createdAt: "2026-01-27"
  },
  {
    id: "p6",
    sku: "NEX-OF-8840",
    name: "NexDesk Ergo Mechanical Keyboard, Silent Tactile, Hot Swap",
    slug: "nexdesk-ergo-mechanical-keyboard",
    brand: "NexDesk",
    categoryId: "computer-accessories",
    subcategory: "Keyboards",
    sellerId: "s2",
    description: "Low-noise tactile keyboard for focused office work with hot-swappable switches and multi-device Bluetooth.",
    price: 149,
    discountPrice: 119,
    taxRate: 0.06,
    stockQuantity: 94,
    status: "approved",
    images: [
      { id: "p6-main", type: "main", url: image("photo-1587829741301-dc798b83add3", "ixid=M3wz"), alt: "Mechanical keyboard" },
      { id: "p6-gallery", type: "gallery", url: image("photo-1618384887929-16ec33fab9ef", "ixid=M3wz"), alt: "Keyboard close up" }
    ],
    variants: [
      { id: "p6-v1", label: "Switch", value: "Silent Tactile", stock: 54 },
      { id: "p6-v2", label: "Switch", value: "Linear", stock: 40 }
    ],
    colors: ["Ivory", "Graphite"],
    sizes: ["75%"],
    specifications: {
      Layout: "75 percent",
      Connectivity: "Bluetooth, 2.4GHz, USB-C",
      Switches: "Hot-swappable silent tactile",
      Battery: "4000mAh"
    },
    weight: "820 g",
    dimensions: "330 x 145 x 35 mm",
    warranty: "1 year warranty",
    returnEligible: true,
    rating: 4.8,
    reviewCount: 772,
    tags: ["office", "new-arrival", "programming"],
    createdAt: "2026-05-17"
  },
  {
    id: "p7",
    sku: "NEX-FA-7104",
    name: "Sora Tech Wool Travel Blazer, Wrinkle Resistant Tailored Fit",
    slug: "sora-tech-wool-travel-blazer",
    brand: "Sora",
    categoryId: "fashion",
    subcategory: "Men's Apparel",
    sellerId: "s1",
    description: "Premium travel blazer with breathable stretch lining, clean tailoring, and day-to-night comfort.",
    price: 229,
    discountPrice: 189,
    taxRate: 0.06,
    stockQuantity: 74,
    status: "approved",
    images: [
      { id: "p7-main", type: "main", url: image("photo-1593032465175-481ac7f401a0", "ixid=M3wz"), alt: "Tailored blazer on hanger" },
      { id: "p7-gallery", type: "gallery", url: image("photo-1506629905607-d405d7d3b0d2", "ixid=M3wz"), alt: "Premium fashion detail" }
    ],
    variants: [
      { id: "p7-v1", label: "Fit", value: "Regular", stock: 34 },
      { id: "p7-v2", label: "Fit", value: "Slim", stock: 40 }
    ],
    colors: ["Navy", "Charcoal"],
    sizes: ["S", "M", "L", "XL"],
    specifications: { Material: "Wool blend", Lining: "Stretch viscose", Care: "Dry clean", Fit: "Tailored" },
    weight: "680 g",
    dimensions: "Folded garment pack",
    warranty: "7 day quality guarantee",
    returnEligible: true,
    rating: 4.6,
    reviewCount: 328,
    tags: ["fashion", "new-arrival"],
    createdAt: "2026-05-21"
  },
  {
    id: "p8",
    sku: "NEX-HL-1802",
    name: "Nami Organic Cotton Bedding Set, Queen, Breathable Percale",
    slug: "nami-organic-cotton-bedding-set",
    brand: "Nami",
    categoryId: "home",
    subcategory: "Bedding",
    sellerId: "s4",
    description: "Soft percale bedding set made from organic cotton with a calm hotel-quality finish.",
    price: 149,
    discountPrice: 119,
    taxRate: 0.05,
    stockQuantity: 86,
    status: "approved",
    images: [
      { id: "p8-main", type: "main", url: image("photo-1505693416388-ac5ce068fe85", "ixid=M3wz"), alt: "Clean bedroom bedding" },
      { id: "p8-gallery", type: "gallery", url: image("photo-1616486338812-3dadae4b4ace", "ixid=M3wz"), alt: "Soft home interior" }
    ],
    variants: [{ id: "p8-v1", label: "Set", value: "Queen", stock: 86 }],
    colors: ["White", "Stone", "Sage"],
    sizes: ["Queen", "King"],
    specifications: { Material: "100% organic cotton", Weave: "Percale", Pieces: "4", ThreadCount: "300" },
    weight: "1.8 kg",
    dimensions: "Queen set",
    warranty: "30 day comfort guarantee",
    returnEligible: true,
    rating: 4.7,
    reviewCount: 614,
    tags: ["home", "best-seller"],
    createdAt: "2026-04-26"
  },
  {
    id: "p9",
    sku: "NEX-GR-0901",
    name: "Kyoto Roast Specialty Coffee Beans, Medium Roast, 1kg",
    slug: "kyoto-roast-specialty-coffee-beans",
    brand: "Kyoto Roast",
    categoryId: "grocery",
    subcategory: "Coffee",
    sellerId: "s3",
    description: "Balanced medium roast coffee with chocolate, almond, and citrus notes for espresso or filter brewing.",
    price: 42,
    discountPrice: 34,
    taxRate: 0.03,
    stockQuantity: 240,
    status: "approved",
    images: [
      { id: "p9-main", type: "main", url: image("photo-1447933601403-0c6688de566e", "ixid=M3wz"), alt: "Coffee beans close up" },
      { id: "p9-gallery", type: "gallery", url: image("photo-1495474472287-4d71bcdd2085", "ixid=M3wz"), alt: "Coffee brewing lifestyle" }
    ],
    variants: [{ id: "p9-v1", label: "Grind", value: "Whole bean", stock: 240 }],
    colors: ["Medium Roast"],
    sizes: ["250g", "1kg"],
    specifications: { Origin: "Blend", Roast: "Medium", Notes: "Chocolate, almond, citrus", Storage: "Airtight pack" },
    weight: "1 kg",
    dimensions: "Resealable pantry bag",
    warranty: "Freshness sealed",
    returnEligible: false,
    rating: 4.8,
    reviewCount: 902,
    tags: ["grocery", "deal"],
    createdAt: "2026-05-02"
  },
  {
    id: "p10",
    sku: "NEX-BO-5010",
    name: "Designing Trustworthy Marketplaces, Hardcover Business Edition",
    slug: "designing-trustworthy-marketplaces-book",
    brand: "NexPress",
    categoryId: "books",
    subcategory: "Business",
    sellerId: "s1",
    description: "A practical book on commerce systems, product trust, seller quality, payment safety, and customer confidence.",
    price: 39,
    discountPrice: 31,
    taxRate: 0.02,
    stockQuantity: 115,
    status: "approved",
    images: [
      { id: "p10-main", type: "main", url: image("photo-1544716278-ca5e3f4abd8c", "ixid=M3wz"), alt: "Books on clean table" },
      { id: "p10-gallery", type: "gallery", url: image("photo-1512820790803-83ca734da794", "ixid=M3wz"), alt: "Book shelf" }
    ],
    variants: [{ id: "p10-v1", label: "Format", value: "Hardcover", stock: 115 }],
    colors: ["Hardcover"],
    sizes: ["Standard"],
    specifications: { Pages: "312", Language: "English", Format: "Hardcover", Publisher: "NexPress" },
    weight: "620 g",
    dimensions: "155 x 230 mm",
    warranty: "Print quality replacement",
    returnEligible: true,
    rating: 4.5,
    reviewCount: 210,
    tags: ["books"],
    createdAt: "2026-03-30"
  },
  {
    id: "p11",
    sku: "NEX-SP-3007",
    name: "Akiro Carbon Training Shoes with Responsive Foam Cushioning",
    slug: "akiro-carbon-training-shoes",
    brand: "Akiro",
    categoryId: "sports",
    subcategory: "Footwear",
    sellerId: "s2",
    description: "Lightweight training shoes with carbon support plate, stable heel, and breathable engineered mesh.",
    price: 159,
    discountPrice: 129,
    taxRate: 0.06,
    stockQuantity: 132,
    status: "approved",
    images: [
      { id: "p11-main", type: "main", url: image("photo-1542291026-7eec264c27ff", "ixid=M3wz"), alt: "Running shoes" },
      { id: "p11-gallery", type: "gallery", url: image("photo-1460353581641-37baddab0fa2", "ixid=M3wz"), alt: "Sports shoes detail" }
    ],
    variants: [{ id: "p11-v1", label: "Size", value: "US 9", stock: 42 }],
    colors: ["White", "Black", "Volt"],
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11"],
    specifications: { Upper: "Engineered mesh", Midsole: "Responsive foam", Use: "Training", Closure: "Lace" },
    weight: "540 g pair",
    dimensions: "Shoe box",
    warranty: "30 day manufacturing warranty",
    returnEligible: true,
    rating: 4.6,
    reviewCount: 744,
    tags: ["sports", "deal"],
    createdAt: "2026-04-12"
  },
  {
    id: "p12",
    sku: "NEX-TO-4471",
    name: "Mira STEM Robotics Kit with App-Guided Coding Projects",
    slug: "mira-stem-robotics-kit",
    brand: "Mira",
    categoryId: "toys",
    subcategory: "STEM Toys",
    sellerId: "s4",
    description: "Beginner-friendly robotics kit with sensors, motors, and guided coding lessons for creative learning.",
    price: 99,
    discountPrice: 79,
    taxRate: 0.05,
    stockQuantity: 58,
    status: "approved",
    images: [
      { id: "p12-main", type: "main", url: image("photo-1581090464777-f3220bbe1b8b", "ixid=M3wz"), alt: "STEM electronics kit" },
      { id: "p12-gallery", type: "gallery", url: image("photo-1558060370-d644479cb6f7", "ixid=M3wz"), alt: "Learning toy parts" }
    ],
    variants: [{ id: "p12-v1", label: "Kit", value: "Starter", stock: 58 }],
    colors: ["Starter Kit"],
    sizes: ["Ages 10+"],
    specifications: { Pieces: "120+", Lessons: "24", App: "Guided coding", Power: "USB rechargeable" },
    weight: "1.1 kg",
    dimensions: "280 x 220 x 70 mm",
    warranty: "1 year parts warranty",
    returnEligible: true,
    rating: 4.7,
    reviewCount: 356,
    tags: ["toys", "education"],
    createdAt: "2026-05-14"
  },
  {
    id: "p13",
    sku: "NEX-AU-9022",
    name: "RoadGuard 4K Dash Camera with Night Vision and GPS Logging",
    slug: "roadguard-4k-dash-camera",
    brand: "RoadGuard",
    categoryId: "automotive",
    subcategory: "Dash Cameras",
    sellerId: "s2",
    description: "Compact 4K dash camera with wide-angle lens, loop recording, GPS logs, and low-light clarity.",
    price: 189,
    discountPrice: 149,
    taxRate: 0.07,
    stockQuantity: 63,
    status: "approved",
    images: [
      { id: "p13-main", type: "main", url: image("photo-1503376780353-7e6692767b70", "ixid=M3wz"), alt: "Car interior dashboard" },
      { id: "p13-gallery", type: "gallery", url: image("photo-1542362567-b07e54358753", "ixid=M3wz"), alt: "Automotive detail" }
    ],
    variants: [{ id: "p13-v1", label: "Storage", value: "64GB bundle", stock: 63 }],
    colors: ["Black"],
    sizes: ["Front Camera"],
    specifications: { Resolution: "4K", Lens: "160 degree", Storage: "64GB included", Features: "GPS, night vision" },
    weight: "220 g",
    dimensions: "86 x 52 x 38 mm",
    warranty: "1 year electronics warranty",
    returnEligible: true,
    rating: 4.4,
    reviewCount: 289,
    tags: ["automotive"],
    createdAt: "2026-02-22"
  },
  {
    id: "p14",
    sku: "NEX-OS-1103",
    name: "ZenLine Desk Organizer Set with Modular Bamboo Trays",
    slug: "zenline-desk-organizer-set",
    brand: "ZenLine",
    categoryId: "office",
    subcategory: "Desk Organization",
    sellerId: "s1",
    description: "Modular office organizer set for stationery, accessories, documents, and daily productivity tools.",
    price: 64,
    discountPrice: 49,
    taxRate: 0.05,
    stockQuantity: 144,
    status: "approved",
    images: [
      { id: "p14-main", type: "main", url: image("photo-1497366754035-f200968a6e72", "ixid=M3wz"), alt: "Clean office desk" },
      { id: "p14-gallery", type: "gallery", url: image("photo-1516321497487-e288fb19713f", "ixid=M3wz"), alt: "Office workspace" }
    ],
    variants: [{ id: "p14-v1", label: "Set", value: "6 piece", stock: 144 }],
    colors: ["Bamboo", "Black"],
    sizes: ["Standard"],
    specifications: { Material: "Bamboo and steel", Pieces: "6", Finish: "Matte", Use: "Office storage" },
    weight: "1.3 kg",
    dimensions: "380 x 260 x 80 mm",
    warranty: "6 month quality warranty",
    returnEligible: true,
    rating: 4.6,
    reviewCount: 487,
    tags: ["office", "best-seller"],
    createdAt: "2026-03-08"
  },
  {
    id: "p15",
    sku: "NEX-PE-2244",
    name: "PawPure Orthopedic Pet Bed with Washable Cooling Cover",
    slug: "pawpure-orthopedic-pet-bed",
    brand: "PawPure",
    categoryId: "pets",
    subcategory: "Pet Beds",
    sellerId: "s4",
    description: "Supportive pet bed with orthopedic foam, washable cover, and cooling fabric for daily comfort.",
    price: 119,
    discountPrice: 89,
    taxRate: 0.05,
    stockQuantity: 95,
    status: "approved",
    images: [
      { id: "p15-main", type: "main", url: image("photo-1601758124510-52d02ddb7cbd", "ixid=M3wz"), alt: "Pet bed in home" },
      { id: "p15-gallery", type: "gallery", url: image("photo-1583337130417-3346a1be7dee", "ixid=M3wz"), alt: "Pet lifestyle" }
    ],
    variants: [{ id: "p15-v1", label: "Size", value: "Medium", stock: 95 }],
    colors: ["Stone", "Charcoal"],
    sizes: ["Small", "Medium", "Large"],
    specifications: { Foam: "Orthopedic memory foam", Cover: "Washable", Base: "Non-slip", Use: "Dogs and cats" },
    weight: "2.8 kg",
    dimensions: "80 x 60 x 18 cm",
    warranty: "1 year foam warranty",
    returnEligible: true,
    rating: 4.7,
    reviewCount: 530,
    tags: ["pets"],
    createdAt: "2026-04-18"
  },
  {
    id: "p16",
    sku: "NEX-HE-7312",
    name: "VitaTrack Smart Health Scale with Body Composition Metrics",
    slug: "vitatrack-smart-health-scale",
    brand: "VitaTrack",
    categoryId: "health",
    subcategory: "Wellness Devices",
    sellerId: "s2",
    description: "Connected health scale with body composition tracking, app sync, and multi-user profiles.",
    price: 89,
    discountPrice: 69,
    taxRate: 0.05,
    stockQuantity: 121,
    status: "approved",
    images: [
      { id: "p16-main", type: "main", url: image("photo-1571019613454-1cb2f99b2d8b", "ixid=M3wz"), alt: "Wellness and fitness equipment" },
      { id: "p16-gallery", type: "gallery", url: image("photo-1518611012118-696072aa579a", "ixid=M3wz"), alt: "Health lifestyle" }
    ],
    variants: [{ id: "p16-v1", label: "Model", value: "Bluetooth", stock: 121 }],
    colors: ["White", "Black"],
    sizes: ["Standard"],
    specifications: { Metrics: "12 body metrics", Sync: "Bluetooth app", Users: "8 profiles", Surface: "Tempered glass" },
    weight: "1.7 kg",
    dimensions: "300 x 300 x 24 mm",
    warranty: "2 year device warranty",
    returnEligible: true,
    rating: 4.5,
    reviewCount: 398,
    tags: ["health", "new-arrival"],
    createdAt: "2026-05-09"
  },
  {
    id: "p17",
    sku: "NEX-LU-6601",
    name: "Aurum Heritage Automatic Watch with Sapphire Crystal",
    slug: "aurum-heritage-automatic-watch",
    brand: "Aurum",
    categoryId: "luxury",
    subcategory: "Watches",
    sellerId: "s1",
    description: "Premium automatic watch with sapphire crystal, exhibition caseback, and verified luxury seller documentation.",
    price: 1299,
    discountPrice: 1099,
    taxRate: 0.1,
    stockQuantity: 18,
    status: "approved",
    images: [
      { id: "p17-main", type: "main", url: image("photo-1524592094714-0f0654e20314", "ixid=M3wz"), alt: "Luxury wrist watch" },
      { id: "p17-gallery", type: "gallery", url: image("photo-1539874754764-5a96559165b0", "ixid=M3wz"), alt: "Watch close up" }
    ],
    variants: [{ id: "p17-v1", label: "Strap", value: "Leather", stock: 18 }],
    colors: ["Silver", "Gold"],
    sizes: ["40 mm"],
    specifications: { Movement: "Automatic", Crystal: "Sapphire", WaterResistance: "50m", Documentation: "Seller verified" },
    weight: "92 g",
    dimensions: "40 mm case",
    warranty: "3 year movement warranty",
    returnEligible: true,
    rating: 4.9,
    reviewCount: 176,
    tags: ["luxury", "premium"],
    createdAt: "2026-01-16"
  }
];

function marketplaceDescription(product: Product) {
  const categoryCopy: Record<string, string> = {
    electronics: "Designed for dependable everyday performance with clear specifications, quality assurance, and seller-backed support.",
    fashion: "A carefully presented style with clear fit information, material details, and easy return eligibility.",
    beauty: "A trusted beauty essential with clear usage information, verified seller fulfillment, and quality-focused packaging.",
    home: "A practical home essential selected for everyday comfort, reliable quality, and easy care.",
    furniture: "A functional furniture piece with documented dimensions, dependable construction, and tracked delivery.",
    kitchen: "A useful kitchen essential with clear specifications, reliable performance, and easy-care materials.",
    grocery: "A pantry favorite supplied by a trusted marketplace seller with clear product and delivery information.",
    books: "A carefully cataloged edition with clear format details, condition information, and protected delivery.",
    sports: "Performance-focused sports equipment with clear specifications, dependable materials, and seller support.",
    toys: "An engaging product with clear age guidance, quality-focused fulfillment, and easy-to-review product details.",
    "baby-kids": "A family essential selected with clear product guidance, quality-focused fulfillment, and dependable delivery.",
    automotive: "A vehicle-focused product with clear compatibility information, reliable specifications, and tracked fulfillment."
  };
  return `${product.name}. ${categoryCopy[product.categoryId] ?? "A trusted marketplace product with clear specifications, verified seller fulfillment, and dependable support."}`;
}

function marketplaceSpecifications(product: Product) {
  const publicSpecifications = Object.fromEntries(
    Object.entries(product.specifications).filter(([key]) => !["Image quality", "Source", "Display", "Marketplace preparation"].includes(key))
  );
  return {
    "Product type": product.subcategory,
    Brand: product.brand,
    Model: product.name,
    Condition: "New",
    ...publicSpecifications,
    Fulfillment: "Tracked marketplace delivery",
    Returns: product.returnEligible ? "Eligible under the listed return policy" : "Final sale"
  };
}

const automotiveNameOverrides: Record<string, { brand: string; name: string }> = {
  gp2924: { brand: "Yamaha", name: "Yamaha YZF-R15 V4 Black Sport Motorcycle" },
  gp2925: { brand: "Honda", name: "Honda CB300F Black Naked Sport Motorcycle" },
  gp2926: { brand: "Kawasaki", name: "Kawasaki Versys-X Black Adventure Motorcycle" },
  gp2927: { brand: "Royal Enfield", name: "Royal Enfield Classic 350 Red Chrome Motorcycle" },
  gp2928: { brand: "KTM", name: "KTM Duke 390 Orange Streetfighter Motorcycle" },
  gp2929: { brand: "Suzuki", name: "Suzuki Gixxer SF Blue Sport Motorcycle" },
  gp2930: { brand: "BMW Motorrad", name: "BMW R nineT Black Cafe Racer Motorcycle" },
  gp2931: { brand: "Harley-Davidson", name: "Harley-Davidson Nightster Black Cruiser Motorcycle" },
  gp2932: { brand: "Honda", name: "Honda Africa Twin Black Adventure Motorcycle" },
  gp2933: { brand: "TVS", name: "TVS Apache RTR Black Urban Sport Motorcycle" },
  gp2934: { brand: "Yamaha", name: "Yamaha MT-15 Blue Street Motorcycle" },
  gp2935: { brand: "Kawasaki", name: "Kawasaki Z650 Black Gold Naked Motorcycle" },
  gp2936: { brand: "Royal Enfield", name: "Royal Enfield Interceptor 650 Silver Motorcycle" },
  gp2937: { brand: "Bajaj", name: "Bajaj Pulsar NS200 Black Red Streetfighter" },
  gp2938: { brand: "Honda", name: "Honda CBR250R Red Sport Motorcycle" },
  gp2939: { brand: "Suzuki", name: "Suzuki GSX-R Blue Supersport Motorcycle" },
  gp2940: { brand: "KTM", name: "KTM RC 390 Orange Performance Motorcycle" },
  gp2941: { brand: "BMW Motorrad", name: "BMW G 310 GS Black Touring Motorcycle" },
  gp2942: { brand: "Ducati", name: "Ducati Monster Red Naked Motorcycle" },
  gp2943: { brand: "Triumph", name: "Triumph Speed 400 Black Roadster Motorcycle" },
  gp2944: { brand: "Honda", name: "Honda CB350 White Street Motorcycle" },
  gp2945: { brand: "Kawasaki", name: "Kawasaki Versys 650 Black Adventure Tourer" },
  gp2946: { brand: "Benelli", name: "Benelli TNT Green Naked Motorcycle" },
  gp2947: { brand: "Hero", name: "Hero Xtreme 160R Black Commuter Motorcycle" },
  gp2948: { brand: "KTM", name: "KTM Duke 250 Lime Streetfighter Motorcycle" },
  gp2949: { brand: "Yamaha", name: "Yamaha R15M Red Black Performance Motorcycle" },
  gp2950: { brand: "Kawasaki", name: "Kawasaki Z900 Black Gold Streetfighter" },
  gp2951: { brand: "BMW Motorrad", name: "BMW F 850 GS Silver Adventure Motorcycle" },
  gp2952: { brand: "Triumph", name: "Triumph Bonneville Black Classic Roadster" },
  gp2953: { brand: "Suzuki", name: "Suzuki Hayabusa Blue Supersport Motorcycle" },
  gp2954: { brand: "Honda", name: "Honda CBR650R Red Sport Motorcycle" },
  gp2955: { brand: "Ducati", name: "Ducati Streetfighter V2 Black Motorcycle" },
  gp2956: { brand: "Royal Enfield", name: "Royal Enfield Continental GT Orange Cafe Racer" },
  gp2957: { brand: "Yamaha", name: "Yamaha FZ-X Green Street Motorcycle" },
  gp2958: { brand: "Toyota", name: "Toyota Fortuner Legender Black Premium SUV" },
  gp2959: { brand: "Honda", name: "Honda City ZX White Executive Sedan" },
  gp2960: { brand: "Tesla", name: "Tesla Model 3 Red Performance Sedan" },
  gp2961: { brand: "Hyundai", name: "Hyundai Creta Blue Compact SUV" },
  gp2962: { brand: "Toyota", name: "Toyota Land Cruiser Black Luxury SUV" },
  gp2963: { brand: "Kia", name: "Kia Carnival White Family SUV" },
  gp2964: { brand: "Maruti Suzuki", name: "Maruti Suzuki Swift Red Compact Car" },
  gp2965: { brand: "BMW", name: "BMW 5 Series Blue Executive Sedan" },
  gp2966: { brand: "Mercedes-Benz", name: "Mercedes-Benz C-Class White Premium Sedan" },
  gp2967: { brand: "Toyota", name: "Toyota Land Cruiser Black Night Edition SUV" },
  gp2968: { brand: "Tesla", name: "Tesla Model S Red Performance Sedan" },
  gp2969: { brand: "Range Rover", name: "Range Rover Sport White Premium SUV" },
  gp2970: { brand: "BMW", name: "BMW 3 Series Blue Sport Sedan" },
  gp2971: { brand: "Jeep", name: "Jeep Wrangler Rubicon White Off-Road SUV" },
  gp2972: { brand: "Audi", name: "Audi Q7 Black Executive SUV" },
  gp2973: { brand: "Mahindra", name: "Mahindra Thar Red Off-Road SUV" },
  gp2974: { brand: "Lamborghini", name: "Lamborghini Huracan Yellow Supercar" },
  gp2975: { brand: "Porsche", name: "Porsche 911 Black Performance Coupe" },
  gp2976: { brand: "Toyota", name: "Toyota Fortuner Black Premium SUV" },
  gp2977: { brand: "Honda", name: "Honda Civic White Executive Sedan" },
  gp2978: { brand: "Tesla", name: "Tesla Model 3 Red Sport Sedan" },
  gp2979: { brand: "Hyundai", name: "Hyundai Tucson Blue Compact SUV" },
  gp2980: { brand: "Lexus", name: "Lexus RX Black Luxury SUV" },
  gp2981: { brand: "Kia", name: "Kia Seltos White Family SUV" },
  gp2982: { brand: "Maruti Suzuki", name: "Maruti Suzuki Baleno Red Compact Car" },
  gp2983: { brand: "BMW", name: "BMW 5 Series Blue Executive Sedan" },
  gp2984: { brand: "Mercedes-Benz", name: "Mercedes-Benz E-Class White Premium Sedan" }
};

const officeNameOverrides: Record<string, { brand: string; name: string }> = {
  gp1481: { brand: "Samsonite", name: "Samsonite Blue Office Laptop Backpack" },
  gp1483: { brand: "Casio", name: "Casio FX-991ES Plus Scientific Calculator" },
  gp1484: { brand: "Classmate", name: "Classmate Pulse Black Spiral Notebook" },
  gp1485: { brand: "Apple", name: "Apple iPad Digital Writing Tablet with Pencil" },
  gp1486: { brand: "Milton", name: "Milton Blue Stainless Steel Water Bottle" },
  gp1487: { brand: "Pilot", name: "Pilot Student Stationery Essentials Kit" },
  gp1488: { brand: "Kokuyo", name: "Kokuyo Black Zipper Pencil Case" },
  gp1489: { brand: "NexOffice", name: "LED Desk Lamp with Pen Organizer" },
  gp1490: { brand: "NexOffice", name: "White True Wireless Earbuds for Calls" },
  gp1491: { brand: "Post-it", name: "Post-it Sticky Notes and Page Marker Set" },
  gp1492: { brand: "Staedtler", name: "Staedtler Geometry and Drafting Tool Set" },
  gp1493: { brand: "S. Chand", name: "Engineering Mathematics Reference Book" },
  gp1494: { brand: "Amazon", name: "Amazon Kindle E-Reader Black" },
  gp1495: { brand: "Casio", name: "Casio FX-991MS Scientific Calculator" },
  gp1496: { brand: "Kokuyo", name: "Kokuyo Black Laptop Sleeve Case" },
  gp1497: { brand: "Cello", name: "Cello Ballpoint Pen Assorted Pack" },
  gp1573: { brand: "Cello", name: "Cello Finegrip Blue Ballpoint Pen" },
  gp1575: { brand: "Parker", name: "Parker Jotter Stainless Steel Ballpoint Pen" },
  gp1576: { brand: "Pilot", name: "Pilot Light Blue Gel Ink Pen" },
  gp1577: { brand: "Cello", name: "Cello Blue Ballpoint Pen" },
  gp1578: { brand: "Pilot", name: "Pilot Black Gel Roller Pen" },
  gp1579: { brand: "Parker", name: "Parker Red Metal Ballpoint Pen" },
  gp1580: { brand: "Zebra", name: "Zebra Rose Gold Retractable Ballpoint Pen" },
  gp1581: { brand: "Parker", name: "Parker Navy Executive Ballpoint Pen" },
  gp1582: { brand: "Uni-ball", name: "Uni-ball White Ballpoint Pen" },
  gp1583: { brand: "Pilot", name: "Pilot Mint Green Gel Pen" },
  gp1584: { brand: "Pilot", name: "Pilot Yellow Gel Pen" },
  gp1585: { brand: "Pentel", name: "Pentel Silver Mechanical Pencil" },
  gp1586: { brand: "Faber-Castell", name: "Faber-Castell Green Graphite Pencil" },
  gp1587: { brand: "Nataraj", name: "Nataraj Blue Graphite Pencil" },
  gp1588: { brand: "Kokuyo", name: "Two Tone Rectangular Eraser" },
  gp1589: { brand: "NexOffice", name: "Spiral Notebook with Blue Ballpoint Pen" },
  gp1591: { brand: "Faber-Castell", name: "Faber-Castell Colored Pencil Box" },
  gp1592: { brand: "Kokuyo", name: "Blue White Soft Eraser" },
  gp1593: { brand: "Kokuyo", name: "Blue Zipper Pencil Pouch" },
  gp1594: { brand: "Doms", name: "Clear 15 cm Plastic Ruler" },
  gp1595: { brand: "Camlin", name: "Yellow Chisel Tip Highlighter" },
  gp1596: { brand: "Sharpie", name: "Black Permanent Marker" },
  gp1597: { brand: "Kokuyo", name: "Tabbed Spiral Office Notebook" },
  gp1598: { brand: "Casio", name: "Casio Desktop Scientific Calculator" },
  gp1599: { brand: "Doms", name: "Blue Single Hole Pencil Sharpener" },
  gp1600: { brand: "Fevicol", name: "Fevicol Glue Stick" },
  gp1601: { brand: "Kokuyo", name: "Blue Handle Office Scissors" },
  gp1602: { brand: "Classmate", name: "Black Spiral Pocket Notebook" },
  gp1603: { brand: "Camlin", name: "Camlin Geometry Compass" },
  gp1604: { brand: "Post-it", name: "Pastel Sticky Notes Stack" },
  gp1605: { brand: "Cello", name: "Cello Finegrip Blue Pen" },
  gp1607: { brand: "Faber-Castell", name: "Faber-Castell Colored Pencil Set" },
  gp1608: { brand: "Kokuyo", name: "Blue White Office Eraser" },
  gp1609: { brand: "Doms", name: "Transparent Plastic Ruler" },
  gp1610: { brand: "Camlin", name: "Yellow Desk Highlighter" },
  gp1611: { brand: "Sharpie", name: "Black Permanent Marker Pen" },
  gp1612: { brand: "Kokuyo", name: "Sky Blue Zipper Pencil Case" },
  gp1613: { brand: "Classmate", name: "Kraft Brown Spiral Notebook" },
  gp1614: { brand: "Casio", name: "Casio Basic Scientific Calculator" },
  gp1615: { brand: "Doms", name: "Blue Pencil Sharpener" },
  gp1616: { brand: "Fevicol", name: "White Glue Stick with Blue Cap" },
  gp1617: { brand: "Kokuyo", name: "Blue Handle Stainless Steel Scissors" },
  gp1618: { brand: "Classmate", name: "Black Pocket Spiral Notebook" },
  gp1619: { brand: "Camlin", name: "Precision Geometry Compass" },
  gp1620: { brand: "Post-it", name: "Pastel Sticky Notes Cube" },
  gp1621: { brand: "Cello", name: "Cello Blue Ballpoint Pen" },
  gp1623: { brand: "Faber-Castell", name: "Faber-Castell Color Pencil Pack" },
  gp1624: { brand: "Kokuyo", name: "Two Tone Office Eraser" },
  gp1625: { brand: "Doms", name: "Clear Measuring Ruler" },
  gp1626: { brand: "Camlin", name: "Yellow Highlighter Marker" },
  gp1627: { brand: "Sharpie", name: "Black Bullet Tip Marker" },
  gp1628: { brand: "Kokuyo", name: "Blue Soft Pencil Case" },
  gp1629: { brand: "Classmate", name: "Kraft Spiral Writing Notebook" },
  gp1630: { brand: "Casio", name: "Casio Black Scientific Calculator" },
  gp1631: { brand: "Doms", name: "Blue Pencil Sharpener" },
  gp1632: { brand: "Fevicol", name: "White Office Glue Stick" },
  gp1633: { brand: "Kokuyo", name: "Blue Office Scissors" },
  gp1634: { brand: "Classmate", name: "Black Spiral Office Notebook" },
  gp1635: { brand: "Camlin", name: "Metal Geometry Compass" },
  gp1636: { brand: "Post-it", name: "Pastel Sticky Note Pad Set" },
  gp1637: { brand: "Camlin", name: "Watercolor Landscape Sketchbook" },
  gp1639: { brand: "Faber-Castell", name: "Faber-Castell Graphite Sketching Kit" },
  gp1640: { brand: "Camlin", name: "Architectural Sketch Pad with Pencils" },
  gp1641: { brand: "Faber-Castell", name: "Faber-Castell Colored Pencil Case" },
  gp1642: { brand: "Doms", name: "Colored Pencils in Storage Tube" },
  gp1643: { brand: "Faber-Castell", name: "Faber-Castell Oil Pastel Set" },
  gp1644: { brand: "Camlin", name: "Dual Tip Color Marker Set" },
  gp1645: { brand: "Camlin", name: "Watercolor Paint Palette Set" },
  gp1646: { brand: "Camlin", name: "Artist Watercolor Tube Set" },
  gp1647: { brand: "Camlin", name: "Artist Paint Brush Set" },
  gp1648: { brand: "NexOffice", name: "White Plastic Artist Mixing Palette" },
  gp1649: { brand: "Doms", name: "Poster Color Paint Pot Set" },
  gp1650: { brand: "Camlin", name: "Watercolor Spiral Art Sketchbook" },
  gp1651: { brand: "NexOffice", name: "White Canvas Panel Set" },
  gp1652: { brand: "NexOffice", name: "Wooden Tabletop Artist Easel" }
};

const officeAllowedProductIds = new Set(Object.keys(officeNameOverrides));
const productNameOverrides = { ...automotiveNameOverrides, ...officeNameOverrides };

export const products: Product[] = [...(generatedProductsData as Product[]), ...(newUploadProductsData as Product[])]
  .filter((rawProduct) => rawProduct.categoryId !== "office" || officeAllowedProductIds.has(rawProduct.id))
  .map((rawProduct) => {
  const override = productNameOverrides[rawProduct.id];
  const overriddenProduct = override
    ? {
        ...rawProduct,
        brand: override.brand,
        name: override.name,
        images: rawProduct.images.map((image) => ({
          ...image,
          alt: image.type === "thumbnail" ? `${override.name} thumbnail` : override.name
        }))
      }
    : rawProduct;
  const product = overriddenProduct;

  return {
    ...product,
    description: marketplaceDescription(product),
    specifications: marketplaceSpecifications(product),
    weight: product.weight === "Varies by product" ? "Refer to the manufacturer specification" : product.weight,
    dimensions: product.dimensions === "Standard marketplace listing" ? "Refer to the selected model or size" : product.dimensions,
    tags: product.tags.filter((tag) => tag !== "uploaded-photo")
  };
});

export const orders: Order[] = [
  { id: "NX-10042", customer: "Avery Carter", items: [{ productId: "gp1", quantity: 1 }], status: "Shipped", total: 128.4, date: "2026-05-27" },
  { id: "NX-10041", customer: "Mina Joseph", items: [{ productId: "gp722", quantity: 2 }, { productId: "gp531", quantity: 1 }], status: "Delivered", total: 248.7, date: "2026-05-26" },
  { id: "NX-10040", customer: "Daniel Kim", items: [{ productId: "gp849", quantity: 1 }], status: "Return requested", total: 69.4, date: "2026-05-24" }
];

export const orderTimeline = [
  "Order placed",
  "Payment success",
  "Packed",
  "Shipped",
  "Out for delivery",
  "Delivered"
] as const;

export const dashboardSeries = [
  { date: "Mon", sales: 18400, orders: 120 },
  { date: "Tue", sales: 21400, orders: 148 },
  { date: "Wed", sales: 19800, orders: 137 },
  { date: "Thu", sales: 25600, orders: 166 },
  { date: "Fri", sales: 31200, orders: 204 },
  { date: "Sat", sales: 28400, orders: 190 },
  { date: "Sun", sales: 33600, orders: 216 }
];

export const paymentMethods = [
  "Credit card test payment",
  "Debit card test payment",
  "UPI test mode",
  "Cash on delivery",
  "Wallet simulation",
  "Stripe test mode",
  "Razorpay test mode"
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getSeller(id: string) {
  return sellers.find((seller) => seller.id === id);
}

export function getCategory(id: string) {
  return categories.find((category) => category.id === id);
}

export function formatMoney(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(value);
}
