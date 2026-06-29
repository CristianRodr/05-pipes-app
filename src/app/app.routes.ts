import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'basic',
    title: 'Basic Page',
    loadComponent: () => import('./pages/basic-page/basic-page.component'),
  },
  {
    path: 'numbers',
    title: 'Numbers Page',
    loadComponent: () =>
      import('./pages/numbers-page/numbers-page.component').then((m) => m.NumbersPageComponent),
  },
  {
    path: 'uncommon',
    title: 'Uncommon Page',
    loadComponent: () =>
      import('./pages/uncommon-page/uncommon-page.component').then((m) => m.UncommonPageComponent),
  },
  {
    path: 'custom',
    title: 'Custom Page',
    loadComponent: () =>
      import('./pages/custom-page/custom-page.component').then((m) => m.CustomPageComponent),
  },
  {
    path: 'Quiz',
    title: 'Quiz Page',
    loadComponent: () =>
      import('./pages/quiz-page-component/quiz-page-component').then((m) => m.QuizPageComponent),
  },
  {
    path: '**',
    redirectTo: 'basic',
  },
];
