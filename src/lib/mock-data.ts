import type { MenuItem, Order } from './types';

export const mockMenuItems: MenuItem[] = [
  // Power-Up Drinks
  { "id": "juice-1", "name": "Orange Juice", "price": 60, "description": "Freshly squeezed orange juice.", "category": "Juices", "image": "8", "imageHint": "orange juice", "inStock": true },
  { "id": "juice-2", "name": "Masala Juice", "price": 80, "description": "Spicy and tangy masala juice.", "category": "Juices", "image": "9", "imageHint": "masala juice", "inStock": true },
  { "id": "drink-1", "name": "Chikoo Shake", "price": 90, "description": "Creamy chikoo milkshake.", "category": "Drinks", "image": "10", "imageHint": "chikoo shake", "inStock": true },
  { "id": "drink-2", "name": "Chocolate Shake", "price": 120, "description": "Thick chocolate milkshake.", "category": "Drinks", "image": "11", "imageHint": "chocolate shake", "inStock": true },
  
  // Quick Start Bites
  { "id": "bite-1", "name": "Vada Pav", "price": 30, "description": "Mumbai's favorite street food.", "category": "Quick Bites", "image": "12", "imageHint": "vada pav", "inStock": true },
  { "id": "bite-2", "name": "Samosa Pav", "price": 30, "description": "Samosa in a pav bread.", "category": "Quick Bites", "image": "6", "imageHint": "samosa", "inStock": true },
  
  // Kerala Special
  { "id": "kerala-1", "name": "Paneer Butter Masala", "price": 100, "description": "Rich and creamy paneer curry.", "category": "Main Course", "image": "2", "imageHint": "paneer butter masala", "inStock": true },
  
  // Indian Veg
  { "id": "veg-1", "name": "Sada Dosa", "price": 40, "description": "Simple plain dosa.", "category": "Main Course", "image": "1", "imageHint": "dosa", "inStock": true },
  
  // Indian Non-Veg
  { "id": "nonveg-1", "name": "Chicken Biryani", "price": 130, "description": "Aromatic and flavorful chicken biryani.", "category": "Non-Veg", "image": "13", "imageHint": "chicken biryani", "inStock": true },
  
  // Yoshi's South Indian Special
  { "id": "yoshi-1", "name": "Sada Dosa", "price": 80, "description": "Classic South Indian crepe.", "category": "South Indian", "image": "3", "imageHint": "sada dosa", "inStock": true },
  { "id": "yoshi-2", "name": "Idli Sambar", "price": 90, "description": "Steamed rice cakes with lentil soup.", "category": "South Indian", "image": "4", "imageHint": "idli sambar", "inStock": true },
  
  // Side Blocks
  { "id": "side-1", "name": "Veg Grilled Sandwich", "price": 80, "description": "Grilled sandwich with fresh vegetables.", "category": "Sandwich & Egg", "image": "5", "imageHint": "grilled sandwich", "inStock": true },
  { "id": "side-2", "name": "Boiled Egg", "price": 80, "description": "A simple boiled egg.", "category": "Sandwich & Egg", "image": "3", "imageHint": "boiled egg", "inStock": true }
];

export const mockComboDeals: MenuItem[] = [
  {
    id: 'combo-1',
    name: 'Mario & Luigi Combo',
    description: 'A Mushroom Pasta and a Fire Flower Curry for two heroes.',
    price: 16.0,
    category: 'normal',
    inStock: true,
    image: "7",
    imageHint": "food combo"
  },
];

export const mockOrders: Order[] = [
  {
    id: 'order-1',
    studentName: 'Alex',
    studentId: 'u12345',
    isFaculty: false,
    items: [
      { menuItem: mockMenuItems[1], quantity: 1 },
      { menuItem: mockMenuItems[3], quantity: 1 },
    ],
    total: 200,
    status: 'new',
    createdAt: Date.now() - 60000 * 5,
    targetArrivalTime: '12:30 PM',
  },
  {
    id: 'order-2',
    studentName: 'Prof. Oak',
    studentId: 'f98765',
    isFaculty: true,
    items: [{ menuItem: mockMenuItems[0], quantity: 1 }],
    total: 60,
    status: 'preparing',
    estimatedTime: 10,
    createdAt: Date.now() - 60000 * 3,
    targetArrivalTime: '12:25 PM',
  },
  {
    id: 'order-3',
    studentName: 'Ben',
    studentId: 'u54321',
    isFaculty: false,
    items: [{ menuItem: mockMenuItems[4], quantity: 2 }],
    total: 60,
    status: 'ready',
    createdAt: Date.now() - 60000 * 10,
    targetArrivalTime: '12:15 PM',
  },
];
