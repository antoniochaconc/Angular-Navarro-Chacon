# Angular-Navarro-Chacon
# Buscador de Pokémon (Angular)

**Autores:** David Navarro Muñoz y Antonio Chacón Durán

## Tema y funcionamiento
Aplicación web desarrollada en Angular para buscar Pokémon conectándose a la API pública [PokéAPI](https://pokeapi.co/). Permite buscar por nombre mediante un formulario con validación, consultar los detalles completos de cada ficha, mostrar mensajes de error si la API falla o no encuentra resultados, marcar Pokémon favoritos (persistidos en `localStorage`) y ver el contador actualizado en pantalla.

Incluye navegación entre vistas con Angular Router (Buscador, Favoritos y Ficha de detalle) y diseño adaptable a móvil.

## Cómo arrancar el proyecto
1. Clonar el repositorio:
   `git clone https://github.com/antoniochaconc/angular-navarro-chacon.git`
2. Instalar las dependencias:
   `npm install`
3. Arrancar el servidor de desarrollo:
   `ng serve` *(o `npm start`)*
4. Abrir `http://localhost:4200/` en el navegador.

## Captura de pantalla
![Captura de la web PokéDex Explorer en Angular](./captura.png)
