import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { forkJoin, map, Observable, switchMap } from 'rxjs';
import { PokemonDetalle, PokemonResumen } from '../models/pokemon.model';

interface PokeApiListaResponse {
  results: { name: string; url: string }[];
}

interface PokeApiPokemonResponse {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string | null;
    other?: {
      'official-artwork'?: {
        front_default: string | null;
      };
    };
  };
  types: { type: { name: string } }[];
  abilities: { ability: { name: string } }[];
  stats: { base_stat: number; stat: { name: string } }[];
}

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://pokeapi.co/api/v2/pokemon';

  obtenerIniciales(limite = 12): Observable<PokemonResumen[]> {
    return this.http
      .get<PokeApiListaResponse>(`${this.baseUrl}?limit=${limite}`)
      .pipe(
        switchMap((resp) =>
          forkJoin(
            resp.results.map((item) => this.buscarPokemonResumen(item.name))
          )
        )
      );
  }

  buscarPokemonResumen(nombre: string): Observable<PokemonResumen> {
    const limpio = nombre.trim().toLowerCase();
    return this.http
      .get<PokeApiPokemonResponse>(`${this.baseUrl}/${encodeURIComponent(limpio)}`)
      .pipe(map((data) => this.mapearResumen(data)));
  }

  obtenerDetalle(nombre: string): Observable<PokemonDetalle> {
    const limpio = nombre.trim().toLowerCase();
    return this.http
      .get<PokeApiPokemonResponse>(`${this.baseUrl}/${encodeURIComponent(limpio)}`)
      .pipe(
        map((data) => ({
          ...this.mapearResumen(data),
          altura: data.height / 10,
          peso: data.weight / 10,
          habilidades: data.abilities.map((a) => a.ability.name),
          estadisticas: data.stats.map((s) => ({
            nombre: s.stat.name,
            valor: s.base_stat,
          })),
        }))
      );
  }

  private mapearResumen(data: PokeApiPokemonResponse): PokemonResumen {
    const artwork =
      data.sprites.other?.['official-artwork']?.front_default ||
      data.sprites.front_default ||
      '';

    return {
      id: data.id,
      nombre: data.name,
      imagen: artwork,
      tipos: data.types.map((t) => t.type.name),
    };
  }
}
