import type { MenuItem, Order } from './types';

export const mockMenuItems: MenuItem[] = [
  { "id": "juice-1", "name": "Orange Juice", "price": 50, "description": "Freshly squeezed orange juice.", "category": "Juices", "image": "8", "imageHint": "orange juice", "inStock": true },
  { "id": "juice-2", "name": "Watermelon Juice", "price": 50, "description": "Cooling watermelon juice.", "category": "Juices", "image": "9", "imageHint": "watermelon juice", "inStock": true },
  { "id": "drink-1", "name": "Cold Coffee", "price": 40, "description": "Rich and creamy cold coffee.", "category": "Drinks", "image": "10", "imageHint": "cold coffee", "inStock": true },
  { "id": "drink-2", "name": "Chocolate Shake", "price": 60, "description": "Thick chocolate milkshake.", "category": "Drinks", "image": "11", "imageHint": "chocolate shake", "inStock": true },
  { "id": "bite-1", "name": "Vada Pav", "price": 15, "description": "Mumbai's favorite street food.", "category": "Quick Bites", "image": "12", "imageHint": "vada pav", "inStock": true },
  { "id": "nonveg-1", "name": "Chicken Biryani", "price": 160, "description": "Aromatic and flavorful chicken biryani.", "category": "Non-Veg", "image": "13", "imageHint": "chicken biryani", "inStock": true }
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
    imageHint: "food combo"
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
    total: 90,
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
    total: 50,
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
    total: 30,
    status: 'ready',
    createdAt: Date.now() - 60000 * 10,
    targetArrivalTime: '12:15 PM',
  },
];
