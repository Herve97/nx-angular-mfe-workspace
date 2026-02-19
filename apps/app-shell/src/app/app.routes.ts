import { Route } from '@angular/router'
import { loadRemoteModule } from '@angular-architects/module-federation'
import { App } from './app'

export const appRoutes: Route[] = [
  // {
  //   path: '',
  //   redirectTo: '/home',
  //   pathMatch: 'full'
  // },
  {
    path: 'login',
    loadComponent: () => import('@university-portal/features').then(m => m.Login)
  },
  {
    path: 'home',
    loadComponent: () => import('./app').then(m => m.App)
  },
  {
    path: 'academics',
    loadComponent: () =>
      loadRemoteModule({
        type: 'module',
        remoteEntry: 'http://localhost:4201/remoteEntry.js',
        exposedModule: './Component'
      }).then(m => m.App)
  },
  {
    path: 'finance',
    loadComponent: () =>
      loadRemoteModule({
        type: 'module',
        remoteEntry: 'http://localhost:4202/remoteEntry.js',
        exposedModule: './Component'
      }).then(m => m.App)
  },
  {
    path: 'student-affairs',
    loadComponent: () =>
      loadRemoteModule({
        type: 'module',
        remoteEntry: 'http://localhost:4203/remoteEntry.js',
        exposedModule: './Component'
      }).then(m => m.App)
  }
]
