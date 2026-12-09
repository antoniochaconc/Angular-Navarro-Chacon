import { Component, input, output } from '@angular/core';
import { PokemonResumen } from '../../models/pokemon.model';
import { TarjetaPokemon } from '../tarjeta-pokemon/tarjeta-pokemon';

/**
 * Componente contenedor reutilizable que pinta una cuadrícula de tarjetas de Pokémon
 * o un mensaje de estado vacío si no hay resultados.
 */
@Component({
  selector: 'app-lista-pokemon',
  imports: [TarjetaPokemon],
  templateUrl: './lista-pokemon.html',
})
export class ListaPokemon {
  // Entradas (@Input con signal input) recibidas desde InicioPage o FavoritosPage.
  readonly pokemones = input.required<PokemonResumen[]>();
  readonly favoritosIds = input.required<number[]>();
  readonly mensajeVacio = input<string>('No hay Pokémon para mostrar.');
  // Salida (@Output con signal output) que reenvía al padre la pulsación de favorito de una tarjeta.
  readonly toggleFavorito = output<PokemonResumen>();

  /** Comprueba si el id de un Pokémon está en la lista de favoritos para marcar su botón. */
  esFavorito(id: number): boolean {
    return this.favoritosIds().includes(id);
  }
}
