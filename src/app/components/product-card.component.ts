import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Product } from '../models/product';
import { PricePipe } from '../pipes/price.pipe';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, PricePipe],
  template: `
    <article class="card">
      <div class="card-media">
        @if (product().featured) {
          <span class="featured-badge">Favorito</span>
        }

        <a class="card-image-link" [routerLink]="['/producto', product().id]">
          <img [src]="product().image" [alt]="product().name" />
        </a>
      </div>

      <div class="card-body">
        <div class="meta-row">
          <p class="category">{{ product().category }}</p>
          <span class="material-pill">{{ product().material }}</span>
        </div>
        <a class="card-title" [routerLink]="['/producto', product().id]">{{ product().name }}</a>
        <p class="description">{{ product().shortDescription }}</p>

        <div class="card-footer">
          <strong>{{ product().price | price }}</strong>
          <button type="button" (click)="addToCart()">Sumar</button>
        </div>
      </div>
    </article>
  `,
  styles: `
    .card {
      position: relative;
      overflow: hidden;
      border: 1px solid var(--border-soft);
      border-radius: 1.5rem;
      background: var(--bg-card-strong);
      box-shadow: var(--shadow-soft);
    }

    .card-media {
      position: relative;
    }

    .card-image-link {
      display: block;
      aspect-ratio: 4 / 3;
      overflow: hidden;
      background: #f4ebf0;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.25s ease;
    }

    .card:hover img {
      transform: scale(1.03);
    }

    .featured-badge {
      position: absolute;
      top: 0.85rem;
      left: 0.85rem;
      z-index: 1;
      padding: 0.45rem 0.7rem;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.9);
      color: var(--accent-strong);
      font-size: 0.76rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }

    .card-body {
      display: grid;
      gap: 0.8rem;
      padding: 1rem;
    }

    .category {
      margin: 0;
      color: var(--accent-strong);
      font-size: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    .meta-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
    }

    .material-pill {
      padding: 0.35rem 0.65rem;
      border: 1px solid rgba(183, 90, 134, 0.14);
      border-radius: 999px;
      background: rgba(255, 247, 251, 0.9);
      color: var(--text-soft);
      font-size: 0.78rem;
      font-weight: 600;
      white-space: nowrap;
    }

    .card-title {
      color: var(--text-strong);
      font-size: 1.1rem;
      font-weight: 700;
      text-decoration: none;
    }

    .description {
      margin: 0;
      color: var(--text-soft);
    }

    .card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }

    strong {
      font-size: 1.1rem;
    }

    button {
      padding: 0.7rem 1rem;
      border: 0;
      border-radius: 999px;
      background: linear-gradient(135deg, var(--accent-strong), var(--accent-soft));
      color: #fff;
      font-weight: 700;
    }
  `,
})
export class ProductCardComponent {
  readonly product = input.required<Product>();

  private readonly cartService = inject(CartService);

  addToCart(): void {
    this.cartService.addProduct(this.product());
  }
}
