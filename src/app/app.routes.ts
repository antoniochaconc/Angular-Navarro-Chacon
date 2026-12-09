import { Routes } from '@angular/router';
import { DetallePokemonPage } from './pages/detalle-pokemon/detalle-pokemon';
import { FavoritosPage } from './pages/favoritos/favoritos';
import { InicioPage } from './pages/inicio/inicio';

/**
 * Mapa de rutas de la aplicación.
 * Cada objeto relaciona una URL (path) con el componente de página que se mostrará en <router-outlet />.
 */
export const routes: Routes = [
  {
    // Ruta raíz ('/'): muestra la página principal con el buscador y la lista inicial.
    path: '',
    component: InicioPage,
  },
  {
    // Ruta '/favoritos': muestra los Pokémon guardados en favoritos.
    path: 'favoritos',
    component: FavoritosPage,
  },
  {
    // Ruta dinámica '/pokemon/:name': ':name' es un parámetro de ruta que recibe el nombre del Pokémon.
    path: 'pokemon/:name',
    component: DetallePokemonPage,
  },
];
