import { Routes } from '@angular/router';
import { ProductLayoutComponent } from './layout/layout.component';

export const PRODUCTS_ROUTES: Routes = [
  {
    path: '',
    component: ProductLayoutComponent,
    children: [
      // /productos  -> lo mandas a /productos/todos (o muestras todo aquí)
      { path: '', pathMatch: 'full', redirectTo: 'todos' },

      // /productos/:category -> catálogo dinámico
      {
        path: ':category',
        loadComponent: () =>
          import('./pages/catalog/catalog.component').then(c => c.CatalogComponent),
      },

      // Opción B: /productos/:category/:slug -> detalle
      // {
      //   path: ':category/:slug',
      //   loadComponent: () =>
      //     import('./pages/product-detail-page/product-detail-page.component').then(c => c.ProductDetailPageComponent),
      // },
    ],
  },
];
