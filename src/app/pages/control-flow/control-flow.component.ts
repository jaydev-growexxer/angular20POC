import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface User {
  id: number;
  name: string;
  role: string;
  active: boolean;
}

@Component({
  selector: 'app-control-flow',
  imports: [CommonModule],
  templateUrl: './control-flow.component.html',
  styleUrl: './control-flow.component.scss'
})
export class ControlFlowComponent {
  // Demo 1: @if directive
  protected isLoggedIn = signal(false);
  protected hasPermission = signal(true);

  // Demo 2: @if with @else
  protected showContent = signal(true);

  // Demo 3: @for directive
  protected items = signal(['Angular', 'React', 'Vue', 'Svelte']);
  
  // Demo 4: @for with objects
  protected users = signal<User[]>([
    { id: 1, name: 'John Doe', role: 'Admin', active: true },
    { id: 2, name: 'Jane Smith', role: 'User', active: true },
    { id: 3, name: 'Bob Johnson', role: 'User', active: false }
  ]);

  // Demo 5: @switch directive
  protected selectedView = signal<'list' | 'grid' | 'table'>('list');

  // Demo 6: Nested control flow
  protected categories = signal([
    { 
      name: 'Frontend', 
      items: ['HTML', 'CSS', 'JavaScript'],
      visible: true
    },
    { 
      name: 'Backend', 
      items: ['Node.js', 'Python', 'Java'],
      visible: false
    },
    { 
      name: 'Database', 
      items: ['MongoDB', 'PostgreSQL', 'MySQL'],
      visible: false
    }
  ]);

  // Methods
  protected toggleLogin(): void {
    this.isLoggedIn.update(value => !value);
  }

  protected togglePermission(): void {
    this.hasPermission.update(value => !value);
  }

  protected toggleContent(): void {
    this.showContent.update(value => !value);
  }

  protected addItem(value: string): void {
    if (value.trim()) {
      this.items.update(items => [...items, value]);
    }
  }

  protected removeItem(index: number): void {
    this.items.update(items => items.filter((_, i) => i !== index));
  }

  protected toggleUserStatus(userId: number): void {
    this.users.update(users => 
      users.map(user => 
        user.id === userId ? { ...user, active: !user.active } : user
      )
    );
  }

  protected changeView(view: 'list' | 'grid' | 'table'): void {
    this.selectedView.set(view);
  }

  protected toggleCategory(index: number): void {
    this.categories.update(categories =>
      categories.map((cat, i) => 
        i === index ? { ...cat, visible: !cat.visible } : cat
      )
    );
  }
}


