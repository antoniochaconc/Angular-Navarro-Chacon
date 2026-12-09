/**
 * Modelo resumido de un Pokémon, usado en listados, tarjetas y favoritos.
 */
export interface PokemonResumen {
  id: number;
  nombre: string;
  imagen: string;
  tipos: string[];
}

/**
 * Modelo completo de un Pokémon para la vista de detalle.
 * Hereda las propiedades básicas de PokemonResumen y añade altura, peso, habilidades y estadísticas.
 */
export interface PokemonDetalle extends PokemonResumen {
  altura: number;
  peso: number;
  habilidades: string[];
  estadisticas: {
    nombre: string;
    valor: number;
  }[];
}
