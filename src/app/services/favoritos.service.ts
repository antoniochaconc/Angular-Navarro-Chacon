import { computed, Injectable, signal } from '@angular/core';
import { PokemonResumen } from '../models/pokemon.model';

// Clave única con la que se guardan los favoritos en localStorage del navegador.
const STORAGE_KEY = 'pokedex_favoritos_navarro_chacon_v1';

/**
 * Servicio global (providedIn: 'root' crea una única instancia compartida o singleton)
 * encargado de gestionar el estado de los Pokémon favoritos y persistirlos en localStorage.
 */
@Injectable({
  providedIn: 'root',
})
export class FavoritosService {
  // Señal (signal) que guarda el mensaje de error si falla la lectura/escritura en localStorage.
  readonly errorAlmacenamiento = signal<string>('');
  // Señal principal con la lista reactiva de favoritos, inicializada desde localStorage.
  readonly favoritos = signal<PokemonResumen[]>(this.cargarIniciales());
  // Señal computada (computed): se recalcula automáticamente cuando cambia `favoritos()`.
  readonly totalFavoritos = computed(() => this.favoritos().length);

  /** Lee y parsea los favoritos guardados en localStorage al arrancar el servicio. */
  private cargarIniciales(): PokemonResumen[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      this.errorAlmacenamiento.set(
        'No se pudieron leer los Pokémon favoritos de localStorage.'
      );
      return [];
    }
  }

  /** Serializa a JSON y guarda la lista actual de favoritos en localStorage. */
  private guardar(lista: PokemonResumen[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
      this.errorAlmacenamiento.set('');
    } catch {
      this.errorAlmacenamiento.set(
        'No se pudieron guardar los favoritos en localStorage.'
      );
    }
  }

  /** Comprueba si un Pokémon (por su id) está actualmente en la lista de favoritos. */
  esFavorito(id: number): boolean {
    return this.favoritos().some((poke) => poke.id === id);
  }

  /** Añade el Pokémon si no estaba en favoritos, o lo quita si ya existía, y guarda el cambio. */
  toggleFavorito(pokemon: PokemonResumen): void {
    const existe = this.esFavorito(pokemon.id);
    const nuevaLista = existe
      ? this.favoritos().filter((item) => item.id !== pokemon.id)
      : [pokemon, ...this.favoritos()];

    this.favoritos.set(nuevaLista);
    this.guardar(nuevaLista);
  }
}
