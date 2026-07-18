import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, shareReplay } from 'rxjs';

import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);

  private readonly productsRequest = this.http
    .get<Product[]>('/data/productos.json')
    .pipe(shareReplay(1));

  getProducts(): Observable<Product[]> {
    return this.productsRequest;
  }
}
