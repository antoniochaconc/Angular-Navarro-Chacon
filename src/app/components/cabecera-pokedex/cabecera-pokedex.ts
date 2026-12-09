import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

/**
 * Componente de cabecera reutilizable.
 * Muestra el título, la barra de navegación y el contador de favoritos.
 */
@Component({
  selector: 'app-cabecera-pokedex',
  // RouterLink permite navegar sin recargar la página; RouterLinkActive marca el enlace activo.
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './cabecera-pokedex.html',
})
export class CabeceraPokedex {
  // Entrada obligatoria (@Input con signal input) que recibe el total de favoritos desde App.
  readonly totalFavoritos = input.required<number>();
}
