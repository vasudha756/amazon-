
import { Product, Category } from './types';

export const CATEGORIES: Category[] = ['All', 'Electronics', 'Lifestyle', 'Home & Living', 'Fashion'];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Aura Sound Pro',
    category: 'Electronics',
    price: 299.99,
    description: 'Immersive noise-cancelling headphones with studio-grade audio fidelity and 40-hour battery life.',
    rating: 4.9,
    image: 'https://picsum.photos/seed/aura/600/600',
    features: ['Active Noise Cancellation', 'Hi-Res Audio', 'Bluetooth 5.2', 'Quick Charge']
  },
  {
    id: '2',
    name: 'Nebula Smart Watch',
    category: 'Electronics',
    price: 199.50,
    description: 'A sophisticated wearable that tracks your health, sleep, and performance with an always-on OLED display.',
    rating: 4.7,
    image: 'https://picsum.photos/seed/nebula/600/600',
    features: ['Heart Rate Monitor', 'GPS Tracking', 'Water Resistant', 'ECG Sensor']
  },
  {
    id: '3',
    name: 'Luxe Linen Set',
    category: 'Fashion',
    price: 89.00,
    description: 'Premium organic linen shirt and trousers designed for breathability and timeless style.',
    rating: 4.5,
    image: 'https://picsum.photos/seed/linen/600/600',
    features: ['100% Organic Linen', 'Sustainable Dye', 'Relaxed Fit']
  },
  {
    id: '4',
    name: 'Zenith Espresso Machine',
    category: 'Home & Living',
    price: 450.00,
    description: 'Professional-grade espresso extraction at the touch of a button. Bring the cafe experience home.',
    rating: 4.8,
    image: 'https://picsum.photos/seed/espresso/600/600',
    features: ['15 Bar Pressure', 'Steam Wand', 'Custom Grind Settings']
  },
  {
    id: '5',
    name: 'Nova Gaming Desk',
    category: 'Home & Living',
    price: 320.00,
    description: 'Ergonomic carbon fiber desk with integrated RGB lighting and cable management systems.',
    rating: 4.6,
    image: 'https://picsum.photos/seed/desk/600/600',
    features: ['RGB Lighting', 'Cable Trays', 'Hook for Headphones']
  },
  {
    id: '6',
    name: 'Titan Backpack',
    category: 'Lifestyle',
    price: 125.00,
    description: 'Water-resistant, anti-theft backpack designed for digital nomads and daily commuters.',
    rating: 4.7,
    image: 'https://picsum.photos/seed/backpack/600/600',
    features: ['Laptop Compartment', 'USB Port', 'RFID Protection']
  },
  {
    id: '7',
    name: 'Vivid Bloom Sneakers',
    category: 'Fashion',
    price: 140.00,
    description: 'Ultra-lightweight performance sneakers with cloud-cushion technology for maximum comfort.',
    rating: 4.4,
    image: 'https://picsum.photos/seed/sneakers/600/600',
    features: ['Breathable Mesh', 'Memory Foam', 'Recycled Materials']
  },
  {
    id: '8',
    name: 'Solar Power Bank',
    category: 'Lifestyle',
    price: 55.99,
    description: 'High-capacity 20,000mAh power bank with integrated solar panels for outdoor adventures.',
    rating: 4.3,
    image: 'https://picsum.photos/seed/solar/600/600',
    features: ['Wireless Charging', 'LED Torch', 'Fast Charging']
  }
];
