import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CabeceraPokedex } from './components/cabecera-pokedex/cabecera-pokedex';
import { FavoritosService } from './services/favoritos.service';

@Component({
  imports: [RouterOutlet, CabeceraPokedex],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly favoritosService = inject(FavoritosService);
}
