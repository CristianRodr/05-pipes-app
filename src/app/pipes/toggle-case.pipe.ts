import {Pipe, PipeTransform} from '@angular/core';

@Pipe({
  name: 'toggleCase'
})

export class ToggleCasePipe implements PipeTransform {
  /**
   * Convierte el texto recibido a mayúsculas o minúsculas según el valor booleano.
   */
  transform(value: string | null | undefined, upper: boolean = true): string {
    if (!value) {
      return '';
    }

    return upper ? value.toUpperCase() : value.toLowerCase();
  }
}
