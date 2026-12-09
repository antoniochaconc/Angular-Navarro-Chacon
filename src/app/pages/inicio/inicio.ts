import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { BuscadorPokemon } from '../../components/buscador-pokemon/buscador-pokemon';
import { ListaPokemon } from '../../components/lista-pokemon/lista-pokemon';
import { PokemonResumen } from '../../models/pokemon.model';
import { FavoritosService } from '../../services/favoritos.service';
import { PokemonService } from '../../services/pokemon.service';

/**
 * Página principal de la aplicación (ruta '/').
 * Coordina el buscador, las consultas a PokéAPI y la lista de resultados.
 */
@Component({
  selector: 'app-inicio',
  imports: [BuscadorPokemon, ListaPokemon],
  templateUrl: './inicio.html',
})
export class InicioPage implements OnInit {
  private readonly pokemonService = inject(PokemonService);
  private readonly favoritosService = inject(FavoritosService);

  // Señales de estado de la página: listado mostrado, indicador de carga y mensaje de error HTTP.
  readonly pokemones = signal<PokemonResumen[]>([]);
  readonly cargando = signal<boolean>(false);
  readonly errorApi = signal<string>('');
  // Señal computada con los IDs favoritos para que ListaPokemon sepa cuáles marcar con estrella.
  readonly favoritosIds = computed(() =>
    this.favoritosService.favoritos().map((f) => f.id)
  );

  /** Al iniciar la página, carga automáticamente los 12 primeros Pokémon. */
  ngOnInit(): void {
    this.cargarIniciales();
  }

  /** Pide al servicio los 12 Pokémon iniciales y actualiza las señales según la respuesta. */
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

  /** Busca un Pokémon concreto por nombre/número y gestiona el error 404 si no existe. */
  buscarPorNombre(nombre: string): void {
    this.cargando.set(true);
    this.errorApi.set('');

    this.pokemonService.buscarPokemonResumen(nombre).subscribe({
      next: (pokemon) => {
        this.pokemones.set([pokemon]);
        this.cargando.set(false);
      },
      error: (err) => {
        this.pokemones.set([]);
        this.cargando.set(false);
        if (err?.status === 404) {
          this.errorApi.set(
            `No se encontró ningún Pokémon llamado "${nombre}" en PokéAPI.`
          );
        } else {
          this.errorApi.set(
            'Error al consultar PokéAPI. Comprueba tu conexión e inténtalo de nuevo.'
          );
        }
      },
    });
  }

  /** Recibe el evento del componente hijo y actualiza los favoritos en FavoritosService. */
  onToggleFavorito(pokemon: PokemonResumen): void {
    this.favoritosService.toggleFavorito(pokemon);
  }
}
