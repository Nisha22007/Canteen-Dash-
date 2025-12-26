import type { MenuItem, Order } from './types';

export const mockMenuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Mushroom Kingdom Pasta',
    description: 'A creamy pasta with a variety of exotic mushrooms.',
    price: 8.5,
    category: 'veg',
    inStock: true,
    image: "1",
    imageHint: "pasta mushrooms"
  },
  {
    id: '2',
    name: 'Fire Flower Curry',
    description: 'A fiery hot curry that will power you up!',
    price: 9.0,
    category: 'spicy',
    inStock: true,
    image: "2",
    imageHint: "spicy curry"
  },
  {
    id: '3',
    name: 'Yoshi\'s Egg Sandwich',
    description: 'A wholesome sandwich with scrambled eggs and greens.',
    price: 5.5,
    category: 'normal',
    inStock: true,
    image: "3",
    imageHint: "egg sandwich"
  },
  {
    id: '4',
    name: 'Super Star Salad',
    description: 'Feel invincible with this fresh and healthy salad.',
    price: 7.0,
    category: 'veg',
    inStock: false,
    image: "4",
    imageHint: "fresh salad"
  },
  {
    id: '5',
    name: 'Bowser\'s BBQ Burger',
    description: 'A monstrously large BBQ burger.',
    price: 12.0,
    category: 'normal',
    inStock: true,
    image: "5",
    imageHint: "bbq burger"
  },
  {
    id: '6',
    name: 'Piranha Plant Popper',
    description: 'Spicy jalapeno poppers that have a bite!',
    price: 6.0,
    category: 'spicy',
    inStock: true,
    image: "6",
    imageHint: "jalapeno poppers"
  },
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
    total: 14.5,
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
    total: 8.5,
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
    total: 24.0,
    status: 'ready',
    createdAt: Date.now() - 60000 * 10,
    targetArrivalTime: '12:15 PM',
  },
];
