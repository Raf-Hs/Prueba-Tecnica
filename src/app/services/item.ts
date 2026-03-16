import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

export interface Item {
  id: number;
  name: string;
  description: string;
}

@Injectable({
  providedIn: 'root',
})
export class ItemService {
  private items: Item[] = [];
  private nextId = 1;

  constructor(private storage: Storage) {
    this.init();
  }

  async init() {
    await this.storage.create();
    const storedItems = await this.storage.get('items');
    if (storedItems) {
      this.items = storedItems;
      const maxId = this.items.reduce((max, item) => Math.max(max, item.id), 0);
      this.nextId = maxId + 1;
    }
  }

  async getItems(): Promise<Item[]> {
    return this.items;
  }

  async addItem(name: string, description: string): Promise<void> {
    const newItem: Item = {
      id: this.nextId++,
      name,
      description,
    };
    this.items.push(newItem);
    await this.storage.set('items', this.items);
  }

  async updateItem(id: number, name: string, description: string): Promise<void> {
    const index = this.items.findIndex(item => item.id === id);
    if (index !== -1) {
      this.items[index] = { id, name, description };
      await this.storage.set('items', this.items);
    }
  }

  async deleteItem(id: number): Promise<void> {
    this.items = this.items.filter(item => item.id !== id);
    await this.storage.set('items', this.items);
  }
}
