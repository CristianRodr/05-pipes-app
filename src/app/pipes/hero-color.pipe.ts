// hero-color.pipe.ts

import { Pipe, PipeTransform } from '@angular/core';
import { Color, ColorMap, ColorTextMap } from '../interfaces/hero.interface';

type ColorFormat = 'text' | 'hex';

@Pipe({
  name: 'heroColor',
})
export class HeroColorPipe implements PipeTransform {
  /**
   * Transforma el color del héroe en texto visible o en código hexadecimal.
   */
  transform(color: Color, format: ColorFormat = 'text'): string {
    if (format === 'hex') {
      return ColorMap[color] ?? '#000000';
    }

    return ColorTextMap[color] ?? 'Color desconocido';
  }
}
