import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'signals',
    loadComponent: () => import('./pages/signals/signals.component').then(m => m.SignalsComponent)
  },
  {
    path: 'computed-signals',
    loadComponent: () => import('./pages/computed-signals/computed-signals.component').then(m => m.ComputedSignalsComponent)
  },
  {
    path: 'effects',
    loadComponent: () => import('./pages/effects/effects.component').then(m => m.EffectsComponent)
  },
  {
    path: 'control-flow',
    loadComponent: () => import('./pages/control-flow/control-flow.component').then(m => m.ControlFlowComponent)
  },
  {
    path: 'input-signals',
    loadComponent: () => import('./pages/input-signals/input-signals.component').then(m => m.InputSignalsComponent)
  },
  {
    path: 'standalone',
    loadComponent: () => import('./pages/standalone/standalone.component').then(m => m.StandaloneComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
