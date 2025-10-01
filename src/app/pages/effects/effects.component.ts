import { Component, signal, effect } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-effects',
  imports: [CommonModule, RouterLink],
  templateUrl: './effects.component.html',
  styleUrl: './effects.component.scss'
})
export class EffectsComponent {
  // Demo 1: Basic effect - logging
  protected count = signal(0);
  protected logs = signal<string[]>([]);

  // Demo 2: Auto-save effect
  protected formData = signal({ name: '', email: '' });
  protected lastSaved = signal<string>('Never');
  protected saveStatus = signal<'idle' | 'saving' | 'saved'>('idle');

  // Demo 3: Theme persistence
  protected theme = signal<'light' | 'dark'>('light');

  // Demo 4: Search with debounce simulation
  protected searchTerm = signal('');
  protected searchResults = signal<string[]>([]);

  constructor() {
    // Effect 1: Log count changes
    effect(() => {
      const currentCount = this.count();
      const timestamp = new Date().toLocaleTimeString();
      this.logs.update(logs => [
        ...logs.slice(-9), // Keep last 10 logs
        `[${timestamp}] Count changed to: ${currentCount}`
      ]);
    });

    // Effect 2: Auto-save
    effect(() => {
      const data = this.formData();
      if (data.name || data.email) {
        this.saveStatus.set('saving');
        // Simulate save
        setTimeout(() => {
          localStorage.setItem('formData', JSON.stringify(data));
          this.lastSaved.set(new Date().toLocaleTimeString());
          this.saveStatus.set('saved');
          setTimeout(() => this.saveStatus.set('idle'), 2000);
        }, 500);
      }
    });

    // Effect 3: Theme persistence
    effect(() => {
      const currentTheme = this.theme();
      localStorage.setItem('theme', currentTheme);
      document.body.setAttribute('data-theme', currentTheme);
    });

    // Effect 4: Search
    effect(() => {
      const term = this.searchTerm();
      if (term.length > 2) {
        // Simulate search
        const allItems = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry', 'Fig', 'Grape'];
        const results = allItems.filter(item => 
          item.toLowerCase().includes(term.toLowerCase())
        );
        this.searchResults.set(results);
      } else {
        this.searchResults.set([]);
      }
    });

    // Load saved data
    const savedFormData = localStorage.getItem('formData');
    if (savedFormData) {
      this.formData.set(JSON.parse(savedFormData));
    }

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      this.theme.set(savedTheme as 'light' | 'dark');
    }
  }

  protected increment(): void {
    this.count.update(v => v + 1);
  }

  protected decrement(): void {
    this.count.update(v => v - 1);
  }

  protected reset(): void {
    this.count.set(0);
  }

  protected clearLogs(): void {
    this.logs.set([]);
  }

  protected updateName(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.formData.update(data => ({ ...data, name: input.value }));
  }

  protected updateEmail(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.formData.update(data => ({ ...data, email: input.value }));
  }

  protected toggleTheme(): void {
    this.theme.update(t => t === 'light' ? 'dark' : 'light');
  }

  protected updateSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }
}


