import type { Product } from "../types/Product"

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 1999,
    category: "Audio",
    description: "Comfortable over-ear headphones with clear sound and rich bass.",
    available: true,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 2999,
    category: "Wearables",
    description: "Track steps, heart rate, and daily activity in one sleek watch.",
    available: true,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 1499,
    category: "Audio",
    description: "Portable speaker with punchy sound for indoor and outdoor use.",
    available: false,
    image:
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Gaming Mouse",
    price: 1299,
    category: "Accessories",
    description: "Smooth tracking, ergonomic grip, and responsive clicks.",
    available: true,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    name: "Laptop Backpack",
    price: 999,
    category: "Bags",
    description: "Water-resistant backpack with laptop sleeve and multiple pockets.",
    available: true,
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    name: "Phone Stand",
    price: 499,
    category: "Accessories",
    description: "Compact desk stand perfect for calls, study, and watching videos.",
    available: true,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
  },
]