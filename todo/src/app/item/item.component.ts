import { Component, EventEmitter, Input, Output } from '@angular/core';
import type { Item as TodoItem } from '../item';
@Component({
  selector: 'app-item',
  standalone: false,
  styleUrl: './item.component.css',
  templateUrl: './item.component.html',
})
export class Item {  @Input() item!: TodoItem;
  @Input() checkboxId = '';
  @Output() remove = new EventEmitter<void>();

  editable = false;

  saveItem(description: string): void {
    const text = description.trim();

    if (text) {
      this.item.description = text;
      this.editable = false;
    }
  }
}
