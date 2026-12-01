import { computed, Injectable, signal } from '@angular/core';
import { PokemonResumen } from '../models/pokemon.model';

const STORAGE_KEY = 'pokedex_favoritos_navarro_chacon_v1';

@Injectable({
  providedIn: 'root',
})
export class FavoritosService {
  readonly errorAlmacenamiento = signal<string>('');
  readonly favoritos = signal<PokemonResumen[]>(this.cargarIniciales());
  readonly totalFavoritos = computed(() => this.favoritos().length);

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

  esFavorito(id: number): boolean {
    return this.favoritos().some((poke) => poke.id === id);
  }

  toggleFavorito(pokemon: PokemonResumen): void {
    const existe = this.esFavorito(pokemon.id);
    const nuevaLista = existe
      ? this.favoritos().filter((item) => item.id !== pokemon.id)
      : [pokemon, ...this.favoritos()];

    this.favoritos.set(nuevaLista);
    this.guardar(nuevaLista);
  }
}
