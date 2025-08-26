import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    resolve: [],
    loadChildren: () => import('./base/base.module').then(m => m.BaseModule), 
  },
  { path: '**', redirectTo: '' }  
];
