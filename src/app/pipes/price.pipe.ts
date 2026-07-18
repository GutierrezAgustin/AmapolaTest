import { Pipe, PipeTransform } from '@angular/core';

import { APP_SETTINGS } from '../app.settings';
import { formatPrice } from '../utils/price';

@Pipe({
  name: 'price',
  standalone: true,
})
export class PricePipe implements PipeTransform {
  transform(value: number): string {
    return formatPrice(value, APP_SETTINGS.currency);
  }
}
