import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

/**
 * Configuración global de la aplicación Angular (sin AppModule, usando arquitectura standalone).
 * Aquí se registran los proveedores (providers) disponibles en toda la app.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    // Captura errores globales del navegador para facilitar la depuración.
    provideBrowserGlobalErrorListeners(),
    // Activa el sistema de enrutamiento con las rutas definidas en app.routes.ts.
    provideRouter(routes),
    // Habilita HttpClient para poder hacer peticiones HTTP (por ejemplo, a la PokéAPI).
    provideHttpClient(),
  ],
};
