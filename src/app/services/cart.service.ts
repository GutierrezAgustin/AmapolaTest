import { computed, Injectable, signal } from '@angular/core';

import { APP_SETTINGS } from '../app.settings';
import { CartItem } from '../models/cart-item';
import { Product } from '../models/product';
import { formatPrice } from '../utils/price';

const STORAGE_KEY = 'catalogo-cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly itemsState = signal<CartItem[]>(this.loadInitialState());

  readonly items = this.itemsState.asReadonly();
  readonly totalItems = computed(() =>
    this.itemsState().reduce((total, item) => total + item.quantity, 0),
  );
  readonly totalPrice = computed(() =>
    this.itemsState().reduce((total, item) => total + item.product.price * item.quantity, 0),
  );

  addProduct(product: Product): void {
    this.itemsState.update((items) => {
      const existingItem = items.find((item) => item.product.id === product.id);

      if (existingItem) {
        return items.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...items, { product, quantity: 1 }];
    });

    this.persist();
  }

  increase(productId: number): void {
    this.itemsState.update((items) =>
      items.map((item) =>
        item.product.id === productId ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );

    this.persist();
  }

  decrease(productId: number): void {
    this.itemsState.update((items) =>
      items
        .map((item) =>
          item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );

    this.persist();
  }

  remove(productId: number): void {
    this.itemsState.update((items) => items.filter((item) => item.product.id !== productId));
    this.persist();
  }

  clear(): void {
    this.itemsState.set([]);
    this.persist();
  }

  buildWhatsAppUrl(extraMessage = ''): string {
    const lines = [
      'Hola, quiero consultar por estos productos:',
      '',
      ...this.itemsState().map(
        (item) =>
          `- ${item.product.name} x${item.quantity} - ${formatPrice(item.product.price * item.quantity, APP_SETTINGS.currency)}`,
      ),
      '',
      `Total estimado: ${formatPrice(this.totalPrice(), APP_SETTINGS.currency)}`,
    ];

    const trimmedMessage = extraMessage.trim();
    if (trimmedMessage) {
      lines.push('', `Comentario del cliente: ${trimmedMessage}`);
    }

    return `https://wa.me/${APP_SETTINGS.whatsappPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  private loadInitialState(): CartItem[] {
    if (typeof localStorage === 'undefined') {
      return [];
    }

    const rawValue = localStorage.getItem(STORAGE_KEY);
    if (!rawValue) {
      return [];
    }

    try {
      return JSON.parse(rawValue) as CartItem[];
    } catch {
      return [];
    }
  }

  private persist(): void {
    if (typeof localStorage === 'undefined') {
      return;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.itemsState()));
  }
}
