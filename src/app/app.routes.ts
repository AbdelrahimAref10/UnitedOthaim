import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage) },
  { path: 'sectors/:id', loadComponent: () => import('./pages/sector/sector.page').then(m => m.SectorPage) },
  // Old links kept working
  { path: 'sectors', redirectTo: '/', pathMatch: 'full' },
  ...['about', 'clients', 'team', 'contact'].map(path => ({ path, redirectTo: '/' })),
  { path: '**', redirectTo: '' },
];
