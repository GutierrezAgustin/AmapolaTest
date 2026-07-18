import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { APP_SETTINGS } from '../app.settings';
import { PricePipe } from '../pipes/price.pipe';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, PricePipe],
  template: `
    <section class="cart-layout">
      <div class="cart-list">
        <div class="section-header">
          <div>
            <p class="eyebrow">Tu seleccion</p>
            <h1>Carrito Amapola</h1>
          </div>
          @if (cartService.items().length) {
            <button type="button" class="ghost-button" (click)="cartService.clear()">
              Vaciar carrito
            </button>
          }
        </div>

        @if (cartService.items().length) {
          <div class="items">
            @for (item of cartService.items(); track item.product.id) {
              <article class="item-row">
                <img [src]="item.product.image" [alt]="item.product.name" />

                <div class="item-info">
                  <a [routerLink]="['/producto', item.product.id]">{{ item.product.name }}</a>
                  <p>{{ item.product.category }}</p>
                  <strong>{{ item.product.price | price }}</strong>
                </div>

                <div class="quantity-box">
                  <button type="button" (click)="cartService.decrease(item.product.id)">-</button>
                  <span>{{ item.quantity }}</span>
                  <button type="button" (click)="cartService.increase(item.product.id)">+</button>
                </div>

                <div class="item-total">
                  <strong>{{ item.product.price * item.quantity | price }}</strong>
                  <button type="button" class="link-button" (click)="cartService.remove(item.product.id)">
                    Quitar
                  </button>
                </div>
              </article>
            }
          </div>
        } @else {
          <div class="empty-state">
            <h2>Tu carrito esta vacio</h2>
            <p>Agrega algunas piezas de la coleccion y luego envia tu pedido por WhatsApp.</p>
            <a routerLink="/">Ir a la coleccion</a>
          </div>
        }
      </div>

      <aside class="summary-card">
        <p class="eyebrow">Resumen</p>
        <h2>Pedido listo para WhatsApp</h2>
        <dl>
          <div>
            <dt>Productos</dt>
            <dd>{{ cartService.totalItems() }}</dd>
          </div>
          <div>
            <dt>Total estimado</dt>
            <dd>{{ cartService.totalPrice() | price }}</dd>
          </div>
        </dl>

        <label>
          Comentario opcional
          <textarea
            [(ngModel)]="customerMessage"
            rows="4"
            placeholder="Ej. Quiero envio, retiro o envolver para regalo"
          ></textarea>
        </label>

        <a
          class="whatsapp-button"
          [class.disabled]="!cartService.items().length"
          [href]="cartService.items().length ? cartService.buildWhatsAppUrl(customerMessage) : null"
          target="_blank"
          rel="noreferrer"
        >
          Comprar por WhatsApp
        </a>

        <p class="helper-text">
          WhatsApp: {{ settings.whatsappDisplay }}. Instagram: &#64;{{ settings.instagramHandle }}.
        </p>
      </aside>
    </section>
  `,
  styles: `
    .cart-layout {
      display: grid;
      grid-template-columns: minmax(0, 1.7fr) minmax(300px, 0.9fr);
      gap: 1.25rem;
      align-items: start;
    }

    .cart-list,
    .summary-card,
    .empty-state {
      border: 1px solid var(--border-soft);
      border-radius: 1.75rem;
      background: var(--bg-card);
      box-shadow: var(--shadow-soft);
    }

    .cart-list,
    .summary-card {
      padding: 1.4rem;
    }

    .section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      margin-bottom: 1rem;
    }

    .section-header h1,
    .summary-card h2,
    .empty-state h2,
    .empty-state p {
      margin: 0;
    }

    .eyebrow {
      margin: 0 0 0.35rem;
      color: var(--accent-strong);
      text-transform: uppercase;
      letter-spacing: 0.06em;
      font-size: 0.78rem;
      font-weight: 700;
    }

    .items {
      display: grid;
      gap: 1rem;
    }

    .item-row {
      display: grid;
      grid-template-columns: 110px minmax(0, 1fr) auto auto;
      gap: 1rem;
      align-items: center;
      padding: 0.9rem;
      border: 1px solid rgba(151, 122, 136, 0.12);
      border-radius: 1.25rem;
      background: rgba(255, 255, 255, 0.72);
    }

    img {
      width: 110px;
      height: 88px;
      border-radius: 1rem;
      object-fit: cover;
    }

    .item-info {
      display: grid;
      gap: 0.3rem;
    }

    .item-info a {
      color: var(--text-strong);
      font-weight: 700;
      text-decoration: none;
    }

    .item-info p,
    .helper-text {
      margin: 0;
      color: var(--text-muted);
    }

    .quantity-box {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.45rem;
      border-radius: 999px;
      background: rgba(183, 90, 134, 0.08);
    }

    .quantity-box button,
    .ghost-button {
      border: 0;
      background: rgba(255, 255, 255, 0.9);
      color: var(--text-strong);
    }

    .quantity-box button {
      width: 2rem;
      height: 2rem;
      border-radius: 999px;
    }

    .item-total {
      display: grid;
      justify-items: end;
      gap: 0.5rem;
    }

    .summary-card {
      display: grid;
      gap: 1rem;
      position: sticky;
      top: 6.5rem;
    }

    dl {
      display: grid;
      gap: 0.65rem;
      margin: 0;
    }

    dl div {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }

    dt,
    dd {
      margin: 0;
    }

    label {
      display: grid;
      gap: 0.45rem;
      font-weight: 600;
    }

    textarea {
      width: 100%;
      padding: 0.85rem 1rem;
      border: 1px solid var(--border-soft);
      border-radius: 1rem;
      background: rgba(255, 255, 255, 0.9);
      resize: vertical;
    }

    .whatsapp-button,
    .empty-state a,
    .ghost-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 3rem;
      padding: 0.85rem 1rem;
      border-radius: 999px;
      font-weight: 700;
      text-decoration: none;
    }

    .whatsapp-button {
      background: linear-gradient(135deg, #1faa59, #25d366);
      color: #fff;
    }

    .whatsapp-button.disabled {
      pointer-events: none;
      opacity: 0.55;
    }

    .empty-state {
      display: grid;
      gap: 0.75rem;
      justify-items: start;
      padding: 1.5rem;
    }

    .empty-state a,
    .ghost-button,
    .link-button {
      background: rgba(255, 255, 255, 0.9);
      color: var(--text-strong);
      border: 0;
    }

    .link-button {
      padding: 0;
      background: transparent;
      color: var(--text-muted);
      text-decoration: underline;
    }

    code {
      padding: 0.1rem 0.3rem;
      border-radius: 0.35rem;
      background: rgba(183, 90, 134, 0.12);
      color: var(--text-strong);
    }

    @media (max-width: 980px) {
      .cart-layout {
        grid-template-columns: 1fr;
      }

      .summary-card {
        position: static;
      }
    }

    @media (max-width: 760px) {
      .item-row {
        grid-template-columns: 1fr;
      }

      img {
        width: 100%;
        height: 180px;
      }

      .item-total {
        justify-items: start;
      }
    }
  `,
})
export class CartPageComponent {
  protected readonly settings = APP_SETTINGS;
  protected readonly cartService = inject(CartService);
  protected customerMessage = '';
}
