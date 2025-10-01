import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signals',
  imports: [CommonModule, RouterLink],
  templateUrl: './signals.component.html',
  styleUrl: './signals.component.scss'
})
export class SignalsComponent {
  // Demo 1: Basic Signal
  protected count = signal(0);
  
  // Demo 2: Signal with Object
  protected user = signal({
    name: 'John Doe',
    age: 30,
    email: 'john@example.com'
  });

  // Demo 3: Multiple Signals
  protected firstName = signal('Jane');
  protected lastName = signal('Smith');
  protected likes = signal(0);

  // Demo 4: Array Signal
  protected items = signal<string[]>(['Apple', 'Banana', 'Orange']);
  protected newItem = signal('');

  // Methods for demos
  protected increment(): void {
    this.count.update(value => value + 1);
  }

  protected decrement(): void {
    this.count.update(value => value - 1);
  }

  protected reset(): void {
    this.count.set(0);
  }

  protected updateUserName(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.user.update(user => ({ ...user, name: input.value }));
  }

  protected updateUserAge(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.user.update(user => ({ ...user, age: parseInt(input.value) || 0 }));
  }

  protected updateFirstName(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.firstName.set(input.value);
  }

  protected updateLastName(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.lastName.set(input.value);
  }

  protected addLike(): void {
    this.likes.update(value => value + 1);
  }

  protected updateNewItem(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.newItem.set(input.value);
  }

  protected addItem(): void {
    if (this.newItem().trim()) {
      this.items.update(items => [...items, this.newItem()]);
      this.newItem.set('');
    }
  }

  protected removeItem(index: number): void {
    this.items.update(items => items.filter((_, i) => i !== index));
  }
}


