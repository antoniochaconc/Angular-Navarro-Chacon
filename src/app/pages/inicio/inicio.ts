import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ListaPokemon } from '../../components/lista-pokemon/lista-pokemon';
import { PokemonResumen } from '../../models/pokemon.model';
import { FavoritosService } from '../../services/favoritos.service';
import { PokemonService } from '../../services/pokemon.service';

@Component({
  selector: 'app-inicio',
  imports: [ListaPokemon],
  templateUrl: './inicio.html',
})
export class InicioPage implements OnInit {
  private readonly pokemonService = inject(PokemonService);
  private readonly favoritosService = inject(FavoritosService);

  readonly pokemones = signal<PokemonResumen[]>([]);
  readonly cargando = signal<boolean>(false);
  readonly errorApi = signal<string>('');
  readonly favoritosIds = computed(() =>
    this.favoritosService.favoritos().map((f) => f.id)
  );

  ngOnInit(): void {
    this.cargarIniciales();
  }

  cargarIniciales(): void {
    this.cargando.set(true);
    this.errorApi.set('');
    this.pokemonService.obtenerIniciales(12).subscribe({
      next: (lista) => {
        this.pokemones.set(lista);
        this.cargando.set(false);
      },
      error: () => {
        this.errorApi.set(
          'No se pudo conectar con PokéAPI. Inténtalo de nuevo en unos segundos.'
        );
        this.cargando.set(false);
      },
    });
  }

  onToggleFavorito(pokemon: PokemonResumen): void {
    this.favoritosService.toggleFavorito(pokemon);
  }
}
