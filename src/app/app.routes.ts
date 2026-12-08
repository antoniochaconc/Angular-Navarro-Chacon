import { Routes } from '@angular/router';
import { DetallePokemonPage } from './pages/detalle-pokemon/detalle-pokemon';
import { FavoritosPage } from './pages/favoritos/favoritos';
import { InicioPage } from './pages/inicio/inicio';

export const routes: Routes = [
  {
    path: '',
    component: InicioPage,
  },
  {
    path: 'favoritos',
    component: FavoritosPage,
  },
  {
    path: 'pokemon/:name',
    component: DetallePokemonPage,
  },
];
