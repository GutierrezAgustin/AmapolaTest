import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { APP_SETTINGS } from './app.settings';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly settings = APP_SETTINGS;
  protected readonly cartService = inject(CartService);
  protected readonly floatingWhatsAppUrl = `https://wa.me/${APP_SETTINGS.whatsappPhone}?text=${encodeURIComponent('Hola, quiero consultar por las joyas de Amapola.')}`;
}
