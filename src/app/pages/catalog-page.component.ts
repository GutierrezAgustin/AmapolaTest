import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

import { APP_SETTINGS } from '../app.settings';
import { ProductCardComponent } from '../components/product-card.component';
import { CartService } from '../services/cart.service';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-catalog-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ProductCardComponent],
  template: `
    <section class="hero">
      <div class="hero-copy-block" [style.background-image]="heroBackground">
        <p class="eyebrow">Joyeria con estilo propio</p>
        <h1>Piezas delicadas para regalar, combinar y brillar todos los dias.</h1>
        <p class="hero-copy">
          Amapola reune acero quirurgico, plata 925, oro 18K y detalles con mucho brillo para que
          elijas tu favorita y envies el pedido en pocos pasos por WhatsApp.
        </p>

        <div class="hero-tags">
          <span>Acero quirurgico</span>
          <span>Plata 925</span>
          <span>Oro 18K</span>
        </div>
      </div>

      <aside class="hero-card">
        <img class="hero-logo" src="brand/logo-amapola.png" alt="Marca Amapola" />
        <p>{{ settings.storeName }}</p>
        <strong>{{ featuredCount() }} piezas destacadas</strong>
        <span>{{ cartService.totalItems() }} seleccionados en tu carrito</span>
        <a routerLink="/carrito">Ver pedido</a>
      </aside>
    </section>

    <section class="trust-strip">
      <article>
        <strong>Pagos</strong>
        <p>MercadoPago y efectivo.</p>
      </article>
      <article>
        <strong>Ubicacion</strong>
        <p>{{ settings.location }}</p>
      </article>
      <article>
        <strong>Envios</strong>
        <p>{{ settings.shippingCopy }}</p>
      </article>
      <article>
        <strong>Extras</strong>
        <p>Sorteos especiales en fechas seleccionadas.</p>
      </article>
    </section>

    <section class="filters">
      <label>
        Buscar
        <input
          [ngModel]="searchTerm()"
          (ngModelChange)="searchTerm.set($event)"
          placeholder="Ej. anillo, dije, corazon, perlas"
        />
      </label>

      <label>
        Categoria
        <select [ngModel]="selectedCategory()" (ngModelChange)="selectedCategory.set($event)">
          <option value="all">Todas</option>
          @for (category of categories(); track category) {
            <option [value]="category">{{ category }}</option>
          }
        </select>
      </label>

      <label>
        Material
        <select [ngModel]="selectedMaterial()" (ngModelChange)="selectedMaterial.set($event)">
          <option value="all">Todos</option>
          @for (material of materials(); track material) {
            <option [value]="material">{{ material }}</option>
          }
        </select>
      </label>

      <label>
        Ordenar
        <select [ngModel]="selectedSort()" (ngModelChange)="selectedSort.set($event)">
          <option value="featured">Destacados primero</option>
          <option value="price-asc">Precio: menor a mayor</option>
          <option value="price-desc">Precio: mayor a menor</option>
          <option value="name-asc">Nombre: A-Z</option>
        </select>
      </label>
    </section>

    <section class="results-header">
      <div>
        <h2>Coleccion Amapola</h2>
        <p>{{ filteredProducts().length }} piezas disponibles</p>
      </div>
    </section>

    @if (filteredProducts().length) {
      <section class="product-grid">
        @for (product of filteredProducts(); track product.id) {
          <app-product-card [product]="product" />
        }
      </section>
    } @else {
      <section class="empty-state">
        <h2>No encontramos productos con ese filtro</h2>
        <p>Proba cambiar la categoria o escribir menos texto en la busqueda.</p>
      </section>
    }
  `,
  styles: `
    .hero {
      display: grid;
      grid-template-columns: minmax(0, 1.9fr) minmax(260px, 1fr);
      gap: 1.25rem;
      align-items: stretch;
      margin-bottom: 1.5rem;
    }

    .hero-copy-block,
    .hero-card,
    .trust-strip,
    .filters,
    .empty-state {
      border: 1px solid var(--border-soft);
      border-radius: 1.75rem;
      background: var(--bg-card);
      box-shadow: var(--shadow-soft);
    }

    .hero-copy-block {
      padding: 1.75rem;
      background-position: center;
      background-size: cover;
    }

    .eyebrow {
      margin: 0 0 0.75rem;
      color: var(--accent-strong);
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      font-size: 0.78rem;
    }

    h1 {
      margin: 0;
      font-size: clamp(2rem, 4vw, 3.4rem);
      line-height: 1.05;
    }

    .hero-copy {
      max-width: 60ch;
      margin: 1rem 0 0;
      color: var(--text-soft);
      font-size: 1.05rem;
    }

    .hero-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.65rem;
      margin-top: 1.25rem;
    }

    .hero-tags span {
      padding: 0.65rem 0.9rem;
      border: 1px solid rgba(183, 90, 134, 0.14);
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.72);
      color: var(--text-strong);
      font-weight: 600;
    }

    .hero-card {
      display: grid;
      gap: 0.45rem;
      padding: 1.5rem;
      align-content: center;
      justify-items: start;
      background: linear-gradient(165deg, rgba(255, 255, 255, 0.96), rgba(255, 241, 247, 0.92));
    }

    .hero-logo {
      width: 100%;
      max-width: 180px;
      border-radius: 1.4rem;
      background: rgba(255, 255, 255, 0.9);
      padding: 0.65rem;
      margin-bottom: 0.5rem;
      box-shadow: 0 18px 38px rgba(124, 90, 108, 0.16);
    }

    .hero-card p,
    .results-header p,
    .empty-state p {
      margin: 0;
    }

    .hero-card strong {
      font-size: 1.9rem;
    }

    .hero-card span {
      color: var(--text-muted);
      font-size: 1rem;
    }

    .hero-card a {
      display: inline-flex;
      width: fit-content;
      margin-top: 1rem;
      padding: 0.8rem 1rem;
      border-radius: 999px;
      background: linear-gradient(135deg, var(--accent-strong), var(--accent-soft));
      color: #fff;
      font-weight: 700;
      text-decoration: none;
    }

    .trust-strip {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 1rem;
      margin-bottom: 1.5rem;
      padding: 1rem 1.1rem;
      background: rgba(255, 255, 255, 0.72);
    }

    .trust-strip article {
      display: grid;
      gap: 0.3rem;
      padding: 0.55rem 0.2rem;
    }

    .trust-strip strong,
    .trust-strip p {
      margin: 0;
    }

    .trust-strip strong {
      color: var(--text-strong);
      font-size: 0.95rem;
    }

    .trust-strip p {
      color: var(--text-muted);
      font-size: 0.92rem;
    }

    .filters {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr;
      gap: 1rem;
      margin-bottom: 1.5rem;
      padding: 1rem;
    }

    label {
      display: grid;
      gap: 0.45rem;
      color: var(--text-soft);
      font-weight: 600;
    }

    input,
    select {
      width: 100%;
      padding: 0.85rem 1rem;
      border: 1px solid var(--border-soft);
      border-radius: 1rem;
      background: rgba(255, 255, 255, 0.92);
    }

    .results-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1rem;
    }

    .results-header h2 {
      margin: 0;
      font-size: 1.2rem;
    }

    .results-header p {
      color: var(--text-muted);
    }

    .product-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1rem;
    }

    .empty-state {
      padding: 2rem;
      text-align: center;
    }

    @media (max-width: 920px) {
      .hero,
      .trust-strip,
      .filters,
      .product-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 640px) {
      h1 {
        font-size: 2.2rem;
      }
    }
  `,
})
export class CatalogPageComponent {
  protected readonly cartService = inject(CartService);
  protected readonly settings = APP_SETTINGS;
  protected readonly heroBackground =
    "linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 248, 252, 0.85)), url('brand/tarjeta-presentacion.jpeg')";

  private readonly productService = inject(ProductService);
  private readonly products = toSignal(this.productService.getProducts(), { initialValue: [] });

  protected readonly searchTerm = signal('');
  protected readonly selectedCategory = signal('all');
  protected readonly selectedMaterial = signal('all');
  protected readonly selectedSort = signal('featured');

  protected readonly categories = computed(() =>
    [...new Set(this.products().map((product) => product.category))].sort(),
  );

  protected readonly materials = computed(() =>
    [...new Set(this.products().map((product) => product.material))].sort(),
  );

  protected readonly featuredCount = computed(
    () => this.products().filter((product) => product.featured).length,
  );

  protected readonly filteredProducts = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    const selectedCategory = this.selectedCategory();
    const selectedMaterial = this.selectedMaterial();
    const selectedSort = this.selectedSort();

    const filtered = this.products().filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesMaterial = selectedMaterial === 'all' || product.material === selectedMaterial;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.material.toLowerCase().includes(query);

      return matchesCategory && matchesMaterial && matchesSearch;
    });

    return [...filtered].sort((left, right) => {
      switch (selectedSort) {
        case 'price-asc':
          return left.price - right.price;
        case 'price-desc':
          return right.price - left.price;
        case 'name-asc':
          return left.name.localeCompare(right.name, 'es');
        case 'featured':
        default:
          return Number(right.featured ?? false) - Number(left.featured ?? false);
      }
    });
  });
}
