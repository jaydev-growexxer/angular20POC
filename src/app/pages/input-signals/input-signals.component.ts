import { Component, input, model, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Child component for Demo 1
@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="user-card">
      <h4>{{ name() }}</h4>
      <p>Email: {{ email() }}</p>
      <p>Age: {{ age() }} years old</p>
    </div>
  `,
  styles: [`
    .user-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1.5rem;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
  `]
})
export class UserCardComponent {
  name = input.required<string>();
  email = input<string>('no-email@example.com');
  age = input<number>(0);
}

// Child component for Demo 2
@Component({
  selector: 'app-counter-child',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="counter-display">
      <h4>Child Component</h4>
      <p>Count from parent: {{ count() }}</p>
      <button class="btn btn-primary" (click)="increment()">Increment in Child</button>
    </div>
  `,
  styles: [`
    .counter-display {
      background: #f8f9fa;
      padding: 1.5rem;
      border-radius: 8px;
      border: 2px solid #e9ecef;
    }
  `]
})
export class CounterChildComponent {
  count = model.required<number>();

  increment(): void {
    this.count.update(v => v + 1);
  }
}

@Component({
  selector: 'app-input-signals',
  imports: [CommonModule, RouterLink, UserCardComponent, CounterChildComponent, FormsModule],
  templateUrl: './input-signals.component.html',
  styleUrl: './input-signals.component.scss'
})
export class InputSignalsComponent {
  // Demo 1: input() signals
  protected userName = 'Alice Johnson';
  protected userEmail = 'alice@example.com';
  protected userAge = 28;

  // Demo 2: model() signals
  protected parentCount = 0;

  // Demo 3: Computed from input
  protected items = ['Item 1', 'Item 2', 'Item 3'];

  protected updateUserName(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.userName = input.value;
  }

  protected updateUserEmail(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.userEmail = input.value;
  }

  protected updateUserAge(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.userAge = parseInt(input.value) || 0;
  }

  protected incrementParent(): void {
    this.parentCount++;
  }
}


