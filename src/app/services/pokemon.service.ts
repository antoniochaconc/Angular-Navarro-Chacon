import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { forkJoin, map, Observable, switchMap } from 'rxjs';
import { PokemonDetalle, PokemonResumen } from '../models/pokemon.model';

// Interfaces internas que representan la estructura JSON exacta que devuelve la PokéAPI.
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

/**
 * Servicio HTTP encargado de consultar la API pública PokéAPI.
 * Devuelve Observables de RxJS para que los componentes se suscriban a los datos asíncronos.
 */
@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  // Cliente HTTP de Angular inyectado para realizar peticiones GET.
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://pokeapi.co/api/v2/pokemon';

  /**
   * Obtiene los primeros `limite` Pokémon.
   * 1) Pide el listado básico de nombres.
   * 2) Con `switchMap` encadena la petición y con `forkJoin` lanza en paralelo la búsqueda
   *    del resumen de cada Pokémon, emitiendo el array completo cuando todas terminan.
   */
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

  /**
   * Busca un Pokémon por nombre o número y transforma la respuesta con `map` al modelo PokemonResumen.
   */
  buscarPokemonResumen(nombre: string): Observable<PokemonResumen> {
    const limpio = nombre.trim().toLowerCase();
    return this.http
      .get<PokeApiPokemonResponse>(`${this.baseUrl}/${encodeURIComponent(limpio)}`)
      .pipe(map((data) => this.mapearResumen(data)));
  }

  /**
   * Obtiene la ficha completa de un Pokémon y convierte sus unidades (decímetros a m, hectogramos a kg).
   */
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

  /** Adapta el objeto crudo de PokéAPI al formato simplificado PokemonResumen usado en la UI. */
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
