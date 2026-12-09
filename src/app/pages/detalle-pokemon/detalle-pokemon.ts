import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PokemonDetalle } from '../../models/pokemon.model';
import { FavoritosService } from '../../services/favoritos.service';
import { PokemonService } from '../../services/pokemon.service';

/**
 * Página de ficha detallada de un Pokémon (ruta '/pokemon/:name').
 * Lee el parámetro ':name' de la URL y consulta la PokéAPI al inicializarse.
 */
@Component({
  selector: 'app-detalle-pokemon',
  imports: [RouterLink],
  templateUrl: './detalle-pokemon.html',
})
export class DetallePokemonPage implements OnInit {
  // ActivatedRoute permite leer los parámetros de la ruta actual (como ':name').
  private readonly route = inject(ActivatedRoute);
  private readonly pokemonService = inject(PokemonService);
  private readonly favoritosService = inject(FavoritosService);

  // Señales de estado de la vista: datos del Pokémon, indicador de carga y posible mensaje de error.
  readonly pokemon = signal<PokemonDetalle | null>(null);
  readonly cargando = signal<boolean>(true);
  readonly error = signal<string>('');

  // Señal computada que se actualiza automáticamente si el Pokémon se añade o quita de favoritos.
  readonly esFavorito = computed(() => {
    const actual = this.pokemon();
    return actual ? this.favoritosService.esFavorito(actual.id) : false;
  });

  /** Hook del ciclo de vida de Angular: se ejecuta al crear el componente. */
  ngOnInit(): void {
    // Obtenemos el parámetro 'name' de la URL (/pokemon/:name).
    const nombre = this.route.snapshot.paramMap.get('name');
    if (!nombre) {
      this.error.set('Nombre de Pokémon no válido.');
      this.cargando.set(false);
      return;
    }

    // Nos suscribimos al Observable de obtenerDetalle() para recibir la respuesta asíncrona de la API.
    this.pokemonService.obtenerDetalle(nombre).subscribe({
      next: (detalle) => {
        this.pokemon.set(detalle);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set(`No se pudo cargar la ficha de "${nombre}".`);
        this.cargando.set(false);
      },
    });
  }

  /** Añade o quita el Pokémon actual de favoritos convirtiéndolo al formato PokemonResumen. */
  toggleFavorito(): void {
    const actual = this.pokemon();
    if (!actual) return;

    this.favoritosService.toggleFavorito({
      id: actual.id,
      nombre: actual.nombre,
      imagen: actual.imagen,
      tipos: actual.tipos,
    });
  }
}
