export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  stock: number;
  image: string;
  supplier: {
    id: string;
    name: string;
    rating: number;
    verified: boolean;
    distance: number;
  };
  description: string;
}

export interface Supplier {
  id: string;
  name: string;
  rating: number;
  totalOrders: number;
  verified: boolean;
  distance: number;
  specialties: string[];
  avatar: string;
  phone: string;
  address: string;
}

export interface Order {
  id: string;
  date: string;
  status: "pending" | "confirmed" | "delivered" | "cancelled";
  total: number;
  items: {
    productId: string;
    name: string;
    quantity: number;
    price: number;
  }[];
  supplier: {
    id: string;
    name: string;
  };
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  message: string;
  timestamp: string;
  type: "sent" | "received";
}

export interface Review {
  id: string;
  vendorName: string;
  rating: number;
  comment: string;
  date: string;
  productName: string;
}

// Mock Data
export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Fresh Tomatoes",
    category: "Vegetables",
    price: 40,
    unit: "kg",
    stock: 150,
    image: "🍅",
    supplier: {
      id: "s1",
      name: "Ram Vegetables",
      rating: 4.5,
      verified: true,
      distance: 2.3,
    },
    description: "Fresh, red tomatoes perfect for street food preparations",
  },
  {
    id: "2",
    name: "Onions",
    category: "Vegetables",
    price: 30,
    unit: "kg",
    stock: 200,
    image: "🧅",
    supplier: {
      id: "s1",
      name: "Ram Vegetables",
      rating: 4.5,
      verified: true,
      distance: 2.3,
    },
    description: "Quality onions for daily cooking needs",
  },
  {
    id: "3",
    name: "Basmati Rice",
    category: "Grains",
    price: 80,
    unit: "kg",
    stock: 100,
    image: "🍚",
    supplier: {
      id: "s2",
      name: "Grain Hub",
      rating: 4.8,
      verified: true,
      distance: 1.5,
    },
    description: "Premium basmati rice for biryanis and pulao",
  },
  {
    id: "4",
    name: "Chicken (Fresh)",
    category: "Meat",
    price: 180,
    unit: "kg",
    stock: 50,
    image: "🍗",
    supplier: {
      id: "s3",
      name: "Metro Meat",
      rating: 4.3,
      verified: true,
      distance: 3.1,
    },
    description: "Fresh chicken for various preparations",
  },
  {
    id: "5",
    name: "Cooking Oil",
    category: "Oil & Spices",
    price: 120,
    unit: "liter",
    stock: 75,
    image: "🫗",
    supplier: {
      id: "s4",
      name: "Spice Kingdom",
      rating: 4.6,
      verified: true,
      distance: 2.8,
    },
    description: "Refined cooking oil for frying and cooking",
  },
  {
    id: "6",
    name: "Green Chilies",
    category: "Vegetables",
    price: 60,
    unit: "kg",
    stock: 80,
    image: "🌶️",
    supplier: {
      id: "s1",
      name: "Ram Vegetables",
      rating: 4.5,
      verified: true,
      distance: 2.3,
    },
    description: "Fresh green chilies for spice and flavor",
  },
];

export const mockSuppliers: Supplier[] = [
  {
    id: "s1",
    name: "Ram Vegetables",
    rating: 4.5,
    totalOrders: 245,
    verified: true,
    distance: 2.3,
    specialties: ["Vegetables", "Fruits"],
    avatar: "👨‍🌾",
    phone: "+91 98765 43210",
    address: "Andheri Market, Mumbai",
  },
  {
    id: "s2",
    name: "Grain Hub",
    rating: 4.8,
    totalOrders: 189,
    verified: true,
    distance: 1.5,
    specialties: ["Grains", "Pulses"],
    avatar: "🏪",
    phone: "+91 98765 43211",
    address: "Dadar Market, Mumbai",
  },
  {
    id: "s3",
    name: "Metro Meat",
    rating: 4.3,
    totalOrders: 156,
    verified: true,
    distance: 3.1,
    specialties: ["Meat", "Seafood"],
    avatar: "🥩",
    phone: "+91 98765 43212",
    address: "Bandra West, Mumbai",
  },
  {
    id: "s4",
    name: "Spice Kingdom",
    rating: 4.6,
    totalOrders: 298,
    verified: true,
    distance: 2.8,
    specialties: ["Spices", "Oil"],
    avatar: "🌶️",
    phone: "+91 98765 43213",
    address: "Crawford Market, Mumbai",
  },
];

export const mockOrders: Order[] = [
  {
    id: "o1",
    date: "2024-01-15",
    status: "delivered",
    total: 450,
    items: [
      { productId: "1", name: "Fresh Tomatoes", quantity: 5, price: 40 },
      { productId: "2", name: "Onions", quantity: 3, price: 30 },
      { productId: "5", name: "Cooking Oil", quantity: 2, price: 120 },
    ],
    supplier: { id: "s1", name: "Ram Vegetables" },
  },
  {
    id: "o2",
    date: "2024-01-18",
    status: "confirmed",
    total: 360,
    items: [
      { productId: "3", name: "Basmati Rice", quantity: 2, price: 80 },
      { productId: "4", name: "Chicken (Fresh)", quantity: 1, price: 180 },
    ],
    supplier: { id: "s2", name: "Grain Hub" },
  },
  {
    id: "o3",
    date: "2024-01-20",
    status: "pending",
    total: 240,
    items: [
      { productId: "6", name: "Green Chilies", quantity: 2, price: 60 },
      { productId: "5", name: "Cooking Oil", quantity: 1, price: 120 },
    ],
    supplier: { id: "s4", name: "Spice Kingdom" },
  },
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: "1",
    senderId: "vendor1",
    senderName: "You",
    message: "Hi, do you have fresh tomatoes available?",
    timestamp: "2024-01-20T10:30:00Z",
    type: "sent",
  },
  {
    id: "2",
    senderId: "s1",
    senderName: "Ram Vegetables",
    message: "Yes, we have fresh tomatoes. How much quantity do you need?",
    timestamp: "2024-01-20T10:32:00Z",
    type: "received",
  },
  {
    id: "3",
    senderId: "vendor1",
    senderName: "You",
    message: "I need 10kg for tomorrow morning delivery",
    timestamp: "2024-01-20T10:35:00Z",
    type: "sent",
  },
  {
    id: "4",
    senderId: "s1",
    senderName: "Ram Vegetables",
    message: "Sure! That will be ₹400 total. I can deliver by 7 AM tomorrow.",
    timestamp: "2024-01-20T10:37:00Z",
    type: "received",
  },
];

export const mockReviews: Review[] = [
  {
    id: "1",
    vendorName: "Rajesh Dosa Corner",
    rating: 5,
    comment: "Excellent quality tomatoes and very timely delivery!",
    date: "2024-01-15",
    productName: "Fresh Tomatoes",
  },
  {
    id: "2",
    vendorName: "Mumbai Vada Pav",
    rating: 4,
    comment: "Good quality rice, will order again.",
    date: "2024-01-12",
    productName: "Basmati Rice",
  },
  {
    id: "3",
    vendorName: "Street Food King",
    rating: 5,
    comment: "Fresh chicken and excellent service. Highly recommended!",
    date: "2024-01-10",
    productName: "Chicken (Fresh)",
  },
];