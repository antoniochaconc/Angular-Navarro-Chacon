import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CabeceraPokedex } from './components/cabecera-pokedex/cabecera-pokedex';
import { FavoritosService } from './services/favoritos.service';

/**
 * Componente raíz de la aplicación (se monta en <app-root> dentro de index.html).
 * Contiene la cabecera común y el <router-outlet> donde se renderizan las páginas.
 */
@Component({
  imports: [RouterOutlet, CabeceraPokedex],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // Inyección moderna con inject(): permite acceder al servicio de favoritos desde la plantilla HTML.
  protected readonly favoritosService = inject(FavoritosService);
}
