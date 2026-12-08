import { Component, computed, inject } from '@angular/core';
import { ListaPokemon } from '../../components/lista-pokemon/lista-pokemon';
import { PokemonResumen } from '../../models/pokemon.model';
import { FavoritosService } from '../../services/favoritos.service';

@Component({
  selector: 'app-favoritos',
  imports: [ListaPokemon],
  templateUrl: './favoritos.html',
})
export class FavoritosPage {
  protected readonly favoritosService = inject(FavoritosService);

  readonly favoritosIds = computed(() =>
    this.favoritosService.favoritos().map((f) => f.id)
  );

  onToggleFavorito(pokemon: PokemonResumen): void {
    this.favoritosService.toggleFavorito(pokemon);
  }
}
