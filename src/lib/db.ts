'use client';
import { mockMenuItems as initialMenuItems } from '@/lib/mock-data';
import type { MenuItem } from '@/lib/types';

// In-memory "database" to simulate real-time updates across components
class InMemoryDatabase {
  private menuItems: MenuItem[];

  constructor(initialData: MenuItem[]) {
    this.menuItems = JSON.parse(JSON.stringify(initialData));
  }

  getMenuItems(): MenuItem[] {
    // Return a deep copy to prevent direct mutation from components
    return JSON.parse(JSON.stringify(this.menuItems));
  }

  updateMenuItemStock(id: string, inStock: boolean): void {
    const itemIndex = this.menuItems.findIndex(item => item.id === id);
    if (itemIndex !== -1) {
      this.menuItems[itemIndex].inStock = inStock;
    }
  }
}

// Singleton instance of the in-memory DB
export const menuDB = new InMemoryDatabase(initialMenuItems);
