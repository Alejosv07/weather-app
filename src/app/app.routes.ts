import { Routes } from '@angular/router';
import { Dashboard } from './weather/pages/dashboard/dashboard';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard
  },
  {
    path: '**',
    redirectTo: ''
  }
];
