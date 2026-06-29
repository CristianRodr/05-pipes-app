// hero-creator.pipe.ts

import { Pipe, PipeTransform } from '@angular/core';
import { Creator } from '../interfaces/hero.interface';

@Pipe({
  name: 'creator',
})
export class HeroCreatorPipe implements PipeTransform {
  /**
   * Convierte el valor numérico del creador en texto legible.
   */
  transform(creator: Creator): string {
    return creator === Creator.DC ? 'DC' : 'Marvel';
  }
}
