import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PokemonResumen } from '../../models/pokemon.model';

/**
 * Componente presentacional que representa una tarjeta individual de Pokémon.
 * Recibe los datos por input y avisa al padre por output cuando se pulsa el botón de favorito.
 */
@Component({
  selector: 'app-tarjeta-pokemon',
  imports: [RouterLink],
  templateUrl: './tarjeta-pokemon.html',
})
export class TarjetaPokemon {
  // Entradas (@Input con signal input): datos del Pokémon y si está marcado como favorito.
  readonly pokemon = input.required<PokemonResumen>();
  readonly esFavorito = input.required<boolean>();
  // Salida (@Output con signal output): emite el Pokémon al componente padre al pulsar favorito.
  readonly toggleFavorito = output<PokemonResumen>();

  /** Emite el Pokémon actual para que el padre lo añada o quite de favoritos. */
  alPulsarFavorito(): void {
    this.toggleFavorito.emit(this.pokemon());
  }
}
