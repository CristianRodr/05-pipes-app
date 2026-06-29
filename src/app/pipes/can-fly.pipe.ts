import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'canFly',
})
export class CanFlyPipe implements PipeTransform {
  /**
   * Convierte un valor booleano en un texto legible para el usuario.
   */
  transform(canFly: boolean): string {
    return canFly ? 'Puede volar' : 'No puede volar';
  }
}
