export interface PokemonResumen {
  id: number;
  nombre: string;
  imagen: string;
  tipos: string[];
}

export interface PokemonDetalle extends PokemonResumen {
  altura: number;
  peso: number;
  habilidades: string[];
  estadisticas: {
    nombre: string;
    valor: number;
  }[];
}
