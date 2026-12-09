import { Component, computed, inject } from '@angular/core';
import { ListaPokemon } from '../../components/lista-pokemon/lista-pokemon';
import { PokemonResumen } from '../../models/pokemon.model';
import { FavoritosService } from '../../services/favoritos.service';

/**
 * Página de favoritos (ruta '/favoritos').
 * Muestra únicamente los Pokémon que el usuario ha guardado en FavoritosService.
 */
@Component({
  selector: 'app-favoritos',
  imports: [ListaPokemon],
  templateUrl: './favoritos.html',
})
export class FavoritosPage {
  protected readonly favoritosService = inject(FavoritosService);

  // Señal computada con los IDs de los favoritos actuales para marcar las tarjetas como activas.
  readonly favoritosIds = computed(() =>
    this.favoritosService.favoritos().map((f) => f.id)
  );

  /** Delega en el servicio el añadir o quitar un Pokémon de favoritos. */
  onToggleFavorito(pokemon: PokemonResumen): void {
    this.favoritosService.toggleFavorito(pokemon);
  }
}
