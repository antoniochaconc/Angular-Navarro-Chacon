import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-cabecera-pokedex',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './cabecera-pokedex.html',
})
export class CabeceraPokedex {
  readonly totalFavoritos = input.required<number>();
}
