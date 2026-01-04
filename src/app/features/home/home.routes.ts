import { Routes } from '@angular/router';
import { HomeLayoutComponent } from './layout/home-layout.component';

export const HOME_ROUTES: Routes = [
  { path: '', component: HomeLayoutComponent, pathMatch: 'full' },
];