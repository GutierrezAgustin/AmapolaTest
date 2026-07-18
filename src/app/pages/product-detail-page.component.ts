import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { PricePipe } from '../pipes/price.pipe';
import { CartService } from '../services/cart.service';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-detail-page',
  standalone: true,
  imports: [CommonModule, RouterLink, PricePipe],
  template: `
    @if (product(); as product) {
      <section class="detail-layout">
        <div class="image-panel">
          <img [src]="product.image" [alt]="product.name" />
        </div>

        <article class="content-panel">
          <a class="back-link" routerLink="/">Volver a la coleccion</a>
          <div class="meta-row">
            <p class="category">{{ product.category }}</p>
            <span class="material-pill">{{ product.material }}</span>
          </div>
          <h1>{{ product.name }}</h1>
          <strong>{{ product.price | price }}</strong>
          <p class="description">{{ product.description }}</p>

          <div class="actions">
            <button type="button" (click)="addToCart()">Sumar al pedido</button>
            <a routerLink="/carrito">Ver carrito</a>
          </div>

          <div class="detail-note">
            <p>Ideal para regalar o sumar un brillo especial a tu look.</p>
          </div>
        </article>
      </section>
    } @else {
      <section class="missing-product">
        <h1>Producto no encontrado</h1>
        <p>La pieza que buscas no esta disponible o fue removida de la coleccion.</p>
        <a routerLink="/">Volver al inicio</a>
      </section>
    }
  `,
  styles: `
    .detail-layout,
    .missing-product {
      border: 1px solid var(--border-soft);
      border-radius: 1.75rem;
      background: var(--bg-card);
      box-shadow: var(--shadow-soft);
    }

    .detail-layout {
      display: grid;
      grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
      overflow: hidden;
    }

    .image-panel {
      min-height: 420px;
      background: #f4ebf0;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .content-panel {
      display: grid;
      gap: 0.9rem;
      align-content: start;
      padding: 1.75rem;
    }

    .back-link,
    .missing-product a,
    .actions a {
      color: var(--text-soft);
      text-decoration: none;
    }

    .category {
      margin: 0;
      color: var(--accent-strong);
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      font-size: 0.78rem;
    }

    .meta-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      flex-wrap: wrap;
    }

    .material-pill {
      padding: 0.4rem 0.75rem;
      border: 1px solid rgba(183, 90, 134, 0.14);
      border-radius: 999px;
      background: rgba(255, 247, 251, 0.92);
      color: var(--text-soft);
      font-size: 0.82rem;
      font-weight: 600;
    }

    h1 {
      margin: 0;
      font-size: clamp(2rem, 4vw, 3rem);
      line-height: 1.05;
    }

    strong {
      font-size: 1.7rem;
    }

    .description {
      margin: 0;
      color: var(--text-soft);
      font-size: 1.05rem;
    }

    .detail-note {
      padding: 0.95rem 1rem;
      border: 1px solid rgba(183, 90, 134, 0.14);
      border-radius: 1rem;
      background: rgba(255, 249, 252, 0.85);
    }

    .detail-note p {
      margin: 0;
      color: var(--text-soft);
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-top: 0.75rem;
    }

    button,
    .actions a,
    .missing-product a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 2.9rem;
      padding: 0.8rem 1rem;
      border: 0;
      border-radius: 999px;
      background: linear-gradient(135deg, var(--accent-strong), var(--accent-soft));
      color: #fff;
      font-weight: 700;
    }

    .actions a,
    .missing-product a {
      background: rgba(255, 255, 255, 0.9);
      color: var(--text-strong);
      border: 1px solid var(--border-soft);
    }

    .missing-product {
      display: grid;
      gap: 0.75rem;
      padding: 2rem;
      justify-items: start;
    }

    .missing-product h1,
    .missing-product p {
      margin: 0;
    }

    @media (max-width: 900px) {
      .detail-layout {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ProductDetailPageComponent {
  private readonly cartService = inject(CartService);
  private readonly productService = inject(ProductService);
  private readonly route = inject(ActivatedRoute);

  private readonly productId = toSignal(
    this.route.paramMap.pipe(map((params) => Number(params.get('id')))),
    { initialValue: 0 },
  );
  private readonly products = toSignal(this.productService.getProducts(), { initialValue: [] });

  protected readonly product = computed(
    () => this.products().find((product) => product.id === this.productId()) ?? null,
  );

  addToCart(): void {
    const product = this.product();

    if (product) {
      this.cartService.addProduct(product);
    }
  }
}
