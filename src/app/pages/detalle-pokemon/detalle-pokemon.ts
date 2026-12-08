import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PokemonDetalle } from '../../models/pokemon.model';
import { FavoritosService } from '../../services/favoritos.service';
import { PokemonService } from '../../services/pokemon.service';

@Component({
  selector: 'app-detalle-pokemon',
  imports: [RouterLink],
  templateUrl: './detalle-pokemon.html',
})
export class DetallePokemonPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly pokemonService = inject(PokemonService);
  private readonly favoritosService = inject(FavoritosService);

  readonly pokemon = signal<PokemonDetalle | null>(null);
  readonly cargando = signal<boolean>(true);
  readonly error = signal<string>('');

  readonly esFavorito = computed(() => {
    const actual = this.pokemon();
    return actual ? this.favoritosService.esFavorito(actual.id) : false;
  });

  ngOnInit(): void {
    const nombre = this.route.snapshot.paramMap.get('name');
    if (!nombre) {
      this.error.set('Nombre de Pokémon no válido.');
      this.cargando.set(false);
      return;
    }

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
