import { Component, signal} from '@angular/core';
import {ToggleCasePipe} from '../../pipes/toggle-case.pipe';
import {heroes} from '../../data/heroes.data';
import {CanFlyPipe} from '../../pipes/can-fly.pipe';
import {HeroColorPipe} from '../../pipes/hero-color.pipe';
import {TitleCasePipe} from '@angular/common';
import {HeroCreatorPipe} from '../../pipes/hero-creator.pipe';
import {HeroSortByPipe} from '../../pipes/hero-sort-by.pipe';
import {Hero} from '../../interfaces/hero.interface';
import {HeroFilterPipe} from '../../pipes/hero-filter.pipe';

@Component({
  selector: 'app-custom-page',
  imports: [ToggleCasePipe, CanFlyPipe, HeroColorPipe, TitleCasePipe, HeroCreatorPipe, HeroSortByPipe, HeroFilterPipe],
  templateUrl: './custom-page.component.html',
})
export class CustomPageComponent {
  name = signal('Cristian Rodriguez');

  upperCase = signal<boolean>(true);

  /**
   * Cambia dinámicamente el formato del texto entre mayúsculas y minúsculas.
   */
  toggleUpperCase(): void {
    this.upperCase.update((value) => !value);
  }

  heroes = signal(heroes);

  sortBy = signal<keyof Hero | null>(null);

  searchQuery = signal('');
}
