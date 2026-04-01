  import { Routes } from '@angular/router';
  import { MainLayout } from './weather/layout/main-layout/main-layout';
  export const routes: Routes = [
    {
      path: '',
      redirectTo: 'weather',
      pathMatch: 'full',
    },
    {
      path: 'weather',
      component: MainLayout,
      data: { layoutClass: "p-4 md:p-8" }
      , children: [
        {
          path: 'dashboard',
          loadComponent: () =>
            import('./weather/pages/dashboard/dashboard')
              .then(m => m.Dashboard),
          data: { layoutClass: "p-4 md:p-8" }
        },
        {
          path: 'forecast',
          loadComponent: () =>
            import('./weather/pages/forecast/forecast')
              .then(m => m.Forecast)
        },
        {
          path: 'map',
          loadComponent: () =>
            import('./weather/pages/map/map')
              .then(m => m.Map),
          data: { layoutClass: 'p-0' }
        },
        {
          path: '',
          redirectTo: 'dashboard',
          pathMatch: 'full'
        }
      ]
    },
    {
      path: '**',
      redirectTo: 'weather'
    }
  ];
