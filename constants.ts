import { Product, Review, Category, Banner, User, Helper } from './types';
import { 
  Smartphone, House, Sparkles, Shirt, HeartPulse, Gamepad2, 
  BookOpen, Dumbbell, Car, Factory, Hammer, Flower2, Disc,
  Watch, Camera, Headphones, Tv, Speaker, Battery, Cable,
  ChefHat, CookingPot, Mic, Armchair, Image, Box, BedDouble, Brush, Lightbulb, Utensils,
  Palette, Droplets, Scissors, Wind, UserCheck, Smile, CloudRain, Footprints, Wallet, Gem, ShoppingBag, Baby,
  Pill, Stethoscope, Activity, Thermometer, Apple,
  Swords, Brain, Dice5, Sun, 
  Book, Backpack, Briefcase, FlaskConical,
  Trophy, Bike, Tent, Mountain,
  Wrench, Shield, Zap, Paintbrush, Lock,
  Shovel, Leaf, Umbrella,
  Video, FileText, Code, Cpu, Monitor, MousePointer2, Ruler,
  Ghost,
  Heart, Gift, Users
} from 'lucide-react';

export const PLACEHOLDER_IMAGE = "https://placehold.co/600x600/f3f4f6/9ca3af?text=No+Image";

export const CURRENCIES = [
  { code: 'USD', symbol: '$', rate: 1, name: 'US Dollar' },
  { code: 'PKR', symbol: 'Rs ', rate: 278, name: 'Pakistani Rupee' },
  { code: 'INR', symbol: '₹', rate: 83, name: 'Indian Rupee' },
  { code: 'EUR', symbol: '€', rate: 0.92, name: 'Euro' },
  { code: 'GBP', symbol: '£', rate: 0.79, name: 'British Pound' },
  { code: 'AED', symbol: 'AED ', rate: 3.67, name: 'UAE Dirham' }
];

// Full Category Hierarchy with Icons
export const FULL_CATEGORIES: Category[] = [
  {
    id: 'wedding',
    name: "Wedding",
    icon: Heart,
    subCategories: [
      { id: 'wd1', name: "Men's Sherwani", icon: Shirt },
      { id: 'wd2', name: "Men's Suits", icon: UserCheck },
      { id: 'wd3', name: "Woman Dress", icon: Gem },
      { id: 'wd4', name: "Woman Clothes", icon: ShoppingBag },
      { id: 'wd5', name: "Wedding Watch", icon: Watch },
      { id: 'wd6', name: "Wedding Gift", icon: Gift },
      { id: 'wd7', name: "Woman Accessories", icon: Gem },
      { id: 'wd8', name: "Wedding Decoration", icon: Sparkles }
    ]
  },
  {
    id: 'electronics',
    name: "Electronics",
    icon: Smartphone,
    subCategories: [
      { id: 'e1', name: "Mobiles", icon: Smartphone },
      { id: 'e2', name: "Smartwatches", icon: Watch },
      { id: 'e3', name: "Cameras", icon: Camera },
      { id: 'e4', name: "Headphones", icon: Headphones },
      { id: 'e5', name: "Earbuds", icon: Mic },
      { id: 'e6', name: "TV & Smart TVs", icon: Tv },
      { id: 'e7', name: "Speakers", icon: Speaker },
      { id: 'e8', name: "Power Banks", icon: Battery },
      { id: 'e9', name: "Accessories", icon: Cable }
    ]
  },
  {
    id: 'anime_fans',
    name: "Anime Fans",
    icon: Ghost,
    subCategories: [
      { id: 'an1', name: "Anime Clothing", icon: Shirt },
      { id: 'an2', name: "Cosplay Outfits (Full Suits)", icon: UserCheck },
      { id: 'an3', name: "Cosplay Accessories", icon: Gem },
      { id: 'an4', name: "Weapons (Props Only)", icon: Swords },
      { id: 'an5', name: "Anime Fashion Wear", icon: ShoppingBag },
      { id: 'an6', name: "Bags & Accessories", icon: Backpack },
      { id: 'an7', name: "Home & Room Anime Collection", icon: Image },
      { id: 'an8', name: "Jewelry & Small Accessories", icon: Watch },
      { id: 'an9', name: "Anime Merch & Collectibles", icon: Trophy }
    ]
  },
  {
    id: 'home_kitchen',
    name: "Home & Kitchen",
    icon: House,
    subCategories: [
      { id: 'h1', name: "Kitchen Tools", icon: ChefHat },
      { id: 'h2', name: "Cookware", icon: CookingPot },
      { id: 'h3', name: "Appliances", icon: Zap },
      { id: 'h4', name: "Furniture", icon: Armchair },
      { id: 'h5', name: "Home Décor", icon: Image },
      { id: 'h6', name: "Storage", icon: Box },
      { id: 'h7', name: "Bedroom", icon: BedDouble },
      { id: 'h8', name: "Cleaning", icon: Brush },
      { id: 'h9', name: "Lighting", icon: Lightbulb },
      { id: 'h10', name: "Dining", icon: Utensils }
    ]
  },
  {
    id: 'beauty',
    name: "Beauty",
    icon: Sparkles,
    subCategories: [
      { id: 'b1', name: "Makeup", icon: Palette },
      { id: 'b2', name: "Skin Care", icon: Droplets },
      { id: 'b3', name: "Hair Care", icon: Scissors },
      { id: 'b4', name: "Perfumes", icon: Wind },
      { id: 'b5', name: "Personal Grooming", icon: UserCheck },
      { id: 'b6', name: "Beauty Tools", icon: Brush },
      { id: 'b7', name: "Bath & Body", icon: CloudRain },
      { id: 'b8', name: "Men’s Grooming", icon: UserCheck },
      { id: 'b9', name: "Oral Care", icon: Smile }
    ]
  },
  {
    id: 'fashion',
    name: "Fashion",
    icon: Shirt,
    subCategories: [
      { id: 'f1', name: "Men’s Shirts", icon: Shirt },
      { id: 'f2', name: "Men’s T-Shirts", icon: Shirt },
      { id: 'f3', name: "Men’s Jeans", icon: Scissors },
      { id: 'f4', name: "Men’s Shoes", icon: Footprints },
      { id: 'f5', name: "Watches", icon: Watch },
      { id: 'f6', name: "Jackets", icon: Shirt },
      { id: 'f7', name: "Wallets", icon: Wallet },
      { id: 'f8', name: "Women’s Dresses", icon: Gem },
      { id: 'f9', name: "Women’s Tops", icon: Shirt },
      { id: 'f10', name: "Women’s Shoes", icon: Footprints },
      { id: 'f11', name: "Jewelry", icon: Gem },
      { id: 'f12', name: "Bags", icon: ShoppingBag },
      { id: 'f13', name: "Modest Wear", icon: House },
      { id: 'f14', name: "Kids Clothing", icon: Baby },
      { id: 'f15', name: "Kids Shoes", icon: Footprints },
      { id: 'f16', name: "School Bags", icon: Backpack },
      { id: 'f17', name: "Woman Clothes", icon: ShoppingBag },
      { id: 'f18', name: "Mens Clothes", icon: Shirt },
      { id: 'f19', name: "Couple Items", icon: Users }
    ]
  },
  {
    id: 'health',
    name: "Health",
    icon: HeartPulse,
    subCategories: [
      { id: 'he1', name: "Vitamins", icon: Pill },
      { id: 'he2', name: "Medical", icon: Stethoscope },
      { id: 'he3', name: "Household", icon: House },
      { id: 'he4', name: "First Aid", icon: Activity },
      { id: 'he5', name: "Cleaning", icon: Brush },
      { id: 'he6', name: "Health Devices", icon: Thermometer },
      { id: 'he7', name: "Diet", icon: Apple }
    ]
  },
  {
    id: 'toys',
    name: "Toys",
    icon: Gamepad2,
    subCategories: [
      { id: 't1', name: "Action Toys", icon: Swords },
      { id: 't2', name: "Educational", icon: Brain },
      { id: 't3', name: "Dolls", icon: Smile },
      { id: 't4', name: "Board Games", icon: Dice5 },
      { id: 't5', name: "Outdoor Toys", icon: Sun },
      { id: 't6', name: "Building Blocks", icon: Box },
      { id: 't7', name: "RC Toys", icon: Gamepad2 }
    ]
  },
  {
    id: 'books',
    name: "Books",
    icon: BookOpen,
    subCategories: [
      { id: 'bk1', name: "Novels", icon: Book },
      { id: 'bk2', name: "Islamic Books", icon: BookOpen },
      { id: 'bk3', name: "School Books", icon: Backpack },
      { id: 'bk4', name: "Comics", icon: Smile },
      { id: 'bk5', name: "Business", icon: Briefcase },
      { id: 'bk6', name: "Children", icon: Baby },
      { id: 'bk7', name: "Science", icon: FlaskConical }
    ]
  },
  {
    id: 'sports',
    name: "Sports",
    icon: Dumbbell,
    subCategories: [
      { id: 's1', name: "Gym", icon: Dumbbell },
      { id: 's2', name: "Sportswear", icon: Shirt },
      { id: 's3', name: "Cricket", icon: Trophy },
      { id: 's4', name: "Football", icon: Trophy },
      { id: 's5', name: "Cycling", icon: Bike },
      { id: 's6', name: "Camping", icon: Tent },
      { id: 's7', name: "Outdoor", icon: Mountain }
    ]
  },
  {
    id: 'automotive',
    name: "Automotive",
    icon: Car,
    subCategories: [
      { id: 'a1', name: "Car Acc", icon: Car },
      { id: 'a2', name: "Bike Acc", icon: Bike },
      { id: 'a3', name: "Car Care", icon: Wrench },
      { id: 'a4', name: "Oils", icon: Droplets },
      { id: 'a5', name: "Lights", icon: Lightbulb },
      { id: 'a6', name: "Tools", icon: Hammer }
    ]
  },
  {
    id: 'industrial',
    name: "Industrial",
    icon: Factory,
    subCategories: [
      { id: 'i1', name: "Lab", icon: FlaskConical },
      { id: 'i2', name: "Measuring", icon: Ruler },
      { id: 'i3', name: "Machines", icon: Factory },
      { id: 'i4', name: "Electrical", icon: Zap },
      { id: 'i5', name: "Safety", icon: Shield }
    ]
  },
  {
    id: 'tools',
    name: "Tools",
    icon: Hammer,
    subCategories: [
      { id: 'tl1', name: "Power Tools", icon: Zap },
      { id: 'tl2', name: "Hand Tools", icon: Hammer },
      { id: 'tl3', name: "Paint", icon: Paintbrush },
      { id: 'tl4', name: "Electrical", icon: Zap },
      { id: 'tl5', name: "Hardware", icon: Lock },
      { id: 'tl6', name: "Plumbing", icon: Wrench },
      { id: 'tl7', name: "Security", icon: Lock }
    ]
  },
  {
    id: 'garden',
    name: "Garden",
    icon: Flower2,
    subCategories: [
      { id: 'g1', name: "Gardening", icon: Shovel },
      { id: 'g2', name: "Seeds", icon: Leaf },
      { id: 'g3', name: "Furniture", icon: Armchair },
      { id: 'g4', name: "Décor", icon: Sun },
      { id: 'g5', name: "Watering", icon: CloudRain },
      { id: 'g6', name: "Patio", icon: Umbrella }
    ]
  },
  {
    id: 'software',
    name: "Software",
    icon: Disc,
    subCategories: [
      { id: 'sw1', name: "Antivirus", icon: Shield },
      { id: 'sw2', name: "Graphic", icon: Palette },
      { id: 'sw3', name: "Video", icon: Video },
      { id: 'sw4', name: "Office", icon: FileText },
      { id: 'sw5', name: "Programming", icon: Code },
      { id: 'sw6', name: "Utilities", icon: Cpu }
    ]
  }
];

// FIX: Add and export initial banner, user, and helper data to be used in storageService for seeding.
export const INITIAL_BANNERS: Banner[] = [
  {
    id: 'banner-1',
    image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9e?auto=format&fit=crop&w=1920&q=80',
    title: 'Up to 50% Off\nElectronics',
    subtitle: 'Discover the latest gadgets and accessories at unbeatable prices.',
    tag: 'Big Sale',
  },
  {
    id: 'banner-2',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1920&q=80',
    title: 'New Fashion\nCollection Arrived',
    subtitle: 'Shop the latest trends and styles for the new season.',
    tag: 'New Arrivals',
  },
  {
    id: 'banner-3',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4de25247d?auto=format&fit=crop&w=1920&q=80',
    title: 'Upgrade Your\nHome & Kitchen',
    subtitle: 'Find everything you need to make your house a home.',
    tag: 'Home Decor',
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'user-1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'user',
    joinedDate: new Date('2023-01-15').toISOString(),
    password: 'password123'
  },
  {
    id: 'user-2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    role: 'user',
    joinedDate: new Date('2023-02-20').toISOString(),
    password: 'password123'
  }
];

export const INITIAL_HELPERS: Helper[] = [
  {
    id: 'helper-1',
    name: 'Staff Member',
    email: 'helper@mkstore.com',
    role: 'helper',
    joinedDate: new Date('2023-03-01').toISOString(),
    password: 'helperpassword',
    securityCode: 'MKHELP'
  }
];

export const MOCK_REVIEWS: Review[] = [];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    title: "Pro Noise-Cancelling Wireless Headphones with Mic",
    price: 159.99,
    originalPrice: 199.99,
    rating: 4.8,
    reviews: 245,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    category: "Electronics",
    badge: "Hot",
    freeShipping: true,
    description: "Experience world-class silence with our Pro Noise-Cancelling Headphones. Featuring 30-hour battery life, plush ear cushions for all-day comfort, and deep, immersive bass.\n\n**Specifications:**\n- Battery Life: 30 Hours\n- Connectivity: Bluetooth 5.0\n- Driver Size: 40mm\n- Weight: 254g"
  },
  {
    id: 2,
    title: "Minimalist Mechanical Leather Watch",
    price: 89.50,
    originalPrice: 129.50,
    rating: 4.5,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
    category: "Fashion",
    description: "A timeless classic. This mechanical watch features a genuine leather strap, sapphire crystal glass, and a precise automatic movement that never needs a battery."
  },
  {
    id: 3,
    title: "Digital Air Fryer XL 5L Capacity",
    price: 65.00,
    originalPrice: 89.00,
    rating: 4.7,
    reviews: 1200,
    image: "https://images.unsplash.com/photo-1585569695678-251f28b725b7?auto=format&fit=crop&w=800&q=80",
    category: "Home & Kitchen",
    badge: "Best Seller",
    freeShipping: true,
    description: "Cook healthy meals with 90% less oil. This XL Air Fryer features 8 presets, a non-stick basket, and app-connected controls for remote monitoring."
  },
  {
    id: 4,
    title: "Ultra-Light Breathable Running Shoes",
    price: 39.99,
    originalPrice: 59.99,
    rating: 4.3,
    reviews: 450,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    category: "Sports",
    description: "Dominate the track with these ultra-light running shoes. Engineered with breathable mesh and high-rebound cushioning to return energy with every step."
  },
  {
    id: 5,
    title: "4K Professional Drone with GPS",
    price: 399.00,
    originalPrice: 499.00,
    rating: 4.9,
    reviews: 56,
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=800&q=80",
    category: "Electronics",
    badge: "New",
    freeShipping: true,
    description: "Capture the world from above. This professional drone offers 4K video, a 3-axis gimbal for stability, and a 5km transmission range with intelligent flight modes."
  },
  {
    id: 6,
    title: "Vitamin C Brightening Face Serum",
    price: 19.99,
    originalPrice: 24.99,
    rating: 4.6,
    reviews: 890,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    category: "Beauty",
    description: "Restore your glow. Our Vitamin C serum is packed with antioxidants to brighten skin tone, reduce fine lines, and hydrate deeply. Paraben and sulfate-free."
  },
  {
    id: 7,
    title: "Ergonomic Mesh Office Chair",
    price: 199.00,
    originalPrice: 249.00,
    rating: 4.7,
    reviews: 310,
    image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=800&q=80",
    category: "Home & Kitchen",
    description: "Work in comfort. This ergonomic chair features breathable mesh, adjustable lumbar support, 3D armrests, and a reclining backrest for long hours at the desk."
  },
  {
    id: 8,
    title: "Gaming Laptop RTX 4060 16GB RAM",
    price: 1199.00,
    originalPrice: 1299.00,
    rating: 4.8,
    reviews: 112,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80",
    category: "Electronics",
    freeShipping: true,
    description: "Level up your game. Powered by the latest RTX 4060, this laptop delivers high-frame-rate gaming on a 144Hz display with RGB keyboard lighting.\n\n**Specifications:**\n- GPU: NVIDIA RTX 4060\n- CPU: Intel Core i7-13700H\n- RAM: 16GB DDR5\n- Storage: 1TB NVMe SSD"
  },
  {
    id: 9,
    title: "Yoga Mat Non-Slip Eco Friendly",
    price: 15.99,
    originalPrice: 19.99,
    rating: 4.4,
    reviews: 230,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=800&q=80",
    category: "Sports",
    description: "Find your balance. This eco-friendly TPE yoga mat provides excellent grip and cushioning. Features alignment lines to help you perfect your poses."
  },
  {
    id: 10,
    title: "Vintage Oversized Denim Jacket",
    price: 35.00,
    originalPrice: 45.00,
    rating: 4.2,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1523205565295-f8e91625443b?auto=format&fit=crop&w=800&q=80",
    category: "Fashion",
    badge: "Trending",
    description: "Retro style, modern fit. This oversized denim jacket features distressed detailing and a vintage wash, perfect for layering over any outfit."
  },
   {
    id: 11,
    title: "Smart Home Hub Control Panel",
    price: 69.99,
    originalPrice: 79.99,
    rating: 4.5,
    reviews: 500,
    image: "https://images.unsplash.com/photo-1558002038-109177381792?auto=format&fit=crop&w=800&q=80",
    category: "Electronics",
    description: "Centralize your smart home. Control lights, locks, thermostats, and cameras from one intuitive touchscreen panel. Voice assistant compatible."
  },
  {
    id: 12,
    title: "Japanese Organic Green Tea Set",
    price: 29.00,
    originalPrice: 35.00,
    rating: 4.9,
    reviews: 150,
    image: "https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?auto=format&fit=crop&w=800&q=80",
    category: "Home & Kitchen",
    description: "Authentic flavor. Sourced directly from Japan, this set includes Matcha, Sencha, and Genmaicha organic teas, packaged in a beautiful gift box."
  }
];