import { Component, input, output } from '@angular/core';
import { PokemonResumen } from '../../models/pokemon.model';

@Component({
  selector: 'app-tarjeta-pokemon',
  templateUrl: './tarjeta-pokemon.html',
})
export class TarjetaPokemon {
  readonly pokemon = input.required<PokemonResumen>();
  readonly esFavorito = input.required<boolean>();
  readonly toggleFavorito = output<PokemonResumen>();

  alPulsarFavorito(): void {
    this.toggleFavorito.emit(this.pokemon());
  }
}
