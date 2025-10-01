import { Component, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

@Component({
  selector: 'app-computed-signals',
  imports: [CommonModule, RouterLink],
  templateUrl: './computed-signals.component.html',
  styleUrl: './computed-signals.component.scss'
})
export class ComputedSignalsComponent {
  // Demo 1: Basic computed
  protected firstName = signal('John');
  protected lastName = signal('Doe');
  protected fullName = computed(() => `${this.firstName()} ${this.lastName()}`);

  // Demo 2: Shopping Cart
  protected cart = signal<CartItem[]>([
    { id: 1, name: 'Laptop', price: 999, quantity: 1 },
    { id: 2, name: 'Mouse', price: 29, quantity: 2 },
    { id: 3, name: 'Keyboard', price: 79, quantity: 1 }
  ]);

  protected subtotal = computed(() => 
    this.cart().reduce((sum, item) => sum + (item.price * item.quantity), 0)
  );

  protected tax = computed(() => this.subtotal() * 0.1);
  protected total = computed(() => this.subtotal() + this.tax());
  protected itemCount = computed(() => 
    this.cart().reduce((sum, item) => sum + item.quantity, 0)
  );

  // Demo 3: Form validation
  protected email = signal('');
  protected password = signal('');
  protected confirmPassword = signal('');

  protected isEmailValid = computed(() => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(this.email());
  });

  protected isPasswordStrong = computed(() => {
    const pass = this.password();
    return pass.length >= 8 && /[A-Z]/.test(pass) && /[0-9]/.test(pass);
  });

  protected passwordsMatch = computed(() => 
    this.password() === this.confirmPassword() && this.password().length > 0
  );

  protected isFormValid = computed(() => 
    this.isEmailValid() && this.isPasswordStrong() && this.passwordsMatch()
  );

  // Demo 4: Temperature converter
  protected celsius = signal(0);
  protected fahrenheit = computed(() => (this.celsius() * 9/5) + 32);
  protected kelvin = computed(() => this.celsius() + 273.15);

  // Demo 5: Task manager
  protected tasks = signal([
    { id: 1, title: 'Learn Signals', completed: true },
    { id: 2, title: 'Master Computed', completed: false },
    { id: 3, title: 'Build App', completed: false },
    { id: 4, title: 'Deploy', completed: false }
  ]);

  protected completedTasks = computed(() => 
    this.tasks().filter(task => task.completed)
  );

  protected pendingTasks = computed(() => 
    this.tasks().filter(task => !task.completed)
  );

  protected progress = computed(() => 
    this.tasks().length > 0 
      ? (this.completedTasks().length / this.tasks().length) * 100 
      : 0
  );

  // Methods
  protected updateFirstName(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.firstName.set(input.value);
  }

  protected updateLastName(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.lastName.set(input.value);
  }

  protected updateQuantity(id: number, delta: number): void {
    this.cart.update(items => 
      items.map(item => 
        item.id === id 
          ? { ...item, quantity: Math.max(0, item.quantity + delta) }
          : item
      ).filter(item => item.quantity > 0)
    );
  }

  protected updateEmail(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.email.set(input.value);
  }

  protected updatePassword(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.password.set(input.value);
  }

  protected updateConfirmPassword(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.confirmPassword.set(input.value);
  }

  protected updateCelsius(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.celsius.set(parseFloat(input.value) || 0);
  }

  protected toggleTask(id: number): void {
    this.tasks.update(tasks =>
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }
}


