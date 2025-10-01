import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

interface ConceptCard {
  title: string;
  description: string;
  route: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  protected readonly concepts: ConceptCard[] = [
    {
      title: 'Signals',
      description: 'Learn about Angular\'s new reactive primitive for fine-grained reactivity',
      route: '/signals',
      icon: '📡',
      color: '#FF6B6B'
    },
    {
      title: 'Computed Signals',
      description: 'Derive values from signals with automatic dependency tracking',
      route: '/computed-signals',
      icon: '🧮',
      color: '#4ECDC4'
    },
    {
      title: 'Effects',
      description: 'React to signal changes with side effects',
      route: '/effects',
      icon: '⚡',
      color: '#45B7D1'
    },
    {
      title: 'New Control Flow',
      description: 'Use built-in @if, @for, @switch directives for better performance',
      route: '/control-flow',
      icon: '🔀',
      color: '#96CEB4'
    },
    {
      title: 'Input Signals',
      description: 'Type-safe component inputs with signal-based reactivity',
      route: '/input-signals',
      icon: '📥',
      color: '#FFEAA7'
    },
    {
      title: 'Standalone Components',
      description: 'Build Angular apps without NgModules',
      route: '/standalone',
      icon: '🎯',
      color: '#DFE6E9'
    }
  ];
}


