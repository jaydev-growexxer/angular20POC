import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-standalone',
  imports: [CommonModule],
  templateUrl: './standalone.component.html',
  styleUrl: './standalone.component.scss'
})
export class StandaloneComponent {
  protected features = [
    {
      title: 'No NgModules',
      description: 'Components declare their own dependencies directly',
      icon: '🎯'
    },
    {
      title: 'Simpler Setup',
      description: 'Less boilerplate, more focused code',
      icon: '✨'
    },
    {
      title: 'Better Tree-shaking',
      description: 'Smaller bundle sizes with dead code elimination',
      icon: '📦'
    },
    {
      title: 'Lazy Loading',
      description: 'Easier code splitting and lazy loading',
      icon: '⚡'
    }
  ];

  protected migrationSteps = [
    'Add standalone: true to component decorator',
    'Add imports array with dependencies',
    'Remove from NgModule declarations',
    'Bootstrap directly with bootstrapApplication',
    'Use loadComponent for routing'
  ];
}


