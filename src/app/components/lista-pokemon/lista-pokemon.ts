import { Component, input, output } from '@angular/core';
import { PokemonResumen } from '../../models/pokemon.model';
import { TarjetaPokemon } from '../tarjeta-pokemon/tarjeta-pokemon';

@Component({
  selector: 'app-lista-pokemon',
  imports: [TarjetaPokemon],
  templateUrl: './lista-pokemon.html',
})
export class ListaPokemon {
  readonly pokemones = input.required<PokemonResumen[]>();
  readonly favoritosIds = input.required<number[]>();
  readonly mensajeVacio = input<string>('No hay Pokémon para mostrar.');
  readonly toggleFavorito = output<PokemonResumen>();

  esFavorito(id: number): boolean {
    return this.favoritosIds().includes(id);
  }
}
