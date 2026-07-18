import { Routes } from '@angular/router';

import { CartPageComponent } from './pages/cart-page.component';
import { CatalogPageComponent } from './pages/catalog-page.component';
import { ProductDetailPageComponent } from './pages/product-detail-page.component';

export const routes: Routes = [
  {
    path: '',
    component: CatalogPageComponent,
    title: 'Catalogo',
  },
  {
    path: 'producto/:id',
    component: ProductDetailPageComponent,
    title: 'Detalle de producto',
  },
  {
    path: 'carrito',
    component: CartPageComponent,
    title: 'Carrito',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
