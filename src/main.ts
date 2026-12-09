// Punto de entrada de la aplicación Angular: arranca el componente raíz (App) con la configuración global (appConfig).
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
