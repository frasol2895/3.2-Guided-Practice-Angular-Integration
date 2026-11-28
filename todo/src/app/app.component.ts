import { Component } from '@angular/core';
import { Item } from './item';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class App {
  filter: 'all' | 'active' | 'done' = 'all';

  allItems: Item[] = [
    { description: 'eat', done: true },
    { description: 'sleep', done: false },
    { description: 'play', done: false },
    { description: 'laugh', done: false },
  ];

  get items(): Item[] {
    if (this.filter === 'all') {
      return this.allItems;
    }

    return this.allItems.filter(item =>
      this.filter === 'done' ? item.done : !item.done
    );
  }

  addItem(description: string): void {
    const text = description.trim();

    if (text) {
      this.allItems.unshift({ description: text, done: false });
    }
  }
    remove(item: Item): void {
    this.allItems = this.allItems.filter(existingItem => existingItem !== item);
  }
}