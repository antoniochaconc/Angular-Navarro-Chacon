import { Component, output, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

/**
 * Componente hijo que contiene el formulario reactivo para buscar Pokémon por nombre o número.
 * Valida la entrada antes de emitir el evento de búsqueda al componente padre (InicioPage).
 */
@Component({
  selector: 'app-buscador-pokemon',
  // ReactiveFormsModule es obligatorio para enlazar [formControl] en la plantilla HTML.
  imports: [ReactiveFormsModule],
  templateUrl: './buscador-pokemon.html',
})
export class BuscadorPokemon {
  // Control reactivo del input de texto: no acepta null y exige campo obligatorio + mínimo 2 caracteres.
  readonly nombreControl = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(2)],
  });

  // Señal con el mensaje de error de validación para mostrarlo en la plantilla.
  readonly errorFormulario = signal<string>('');
  // Eventos de salida (@Output con signal output) para avisar al componente padre.
  readonly buscar = output<string>();
  readonly restablecer = output<void>();

  /** Se ejecuta al enviar el formulario: limpia espacios, valida y emite el texto si es válido. */
  alEnviar(): void {
    const valor = this.nombreControl.value.trim();
    this.nombreControl.setValue(valor);

    // Si el FormControl no cumple las validaciones, mostramos el mensaje correspondiente.
    if (this.nombreControl.invalid) {
      if (this.nombreControl.hasError('required')) {
        this.errorFormulario.set('Escribe el nombre de un Pokémon para buscar.');
      } else {
        this.errorFormulario.set(
          'El nombre debe tener al menos 2 caracteres.'
        );
      }
      return;
    }

    this.errorFormulario.set('');
    this.buscar.emit(valor);
  }

  /** Limpia el campo de búsqueda, borra errores y avisa al padre para recargar los iniciales. */
  alRestablecer(): void {
    this.nombreControl.reset('');
    this.errorFormulario.set('');
    this.restablecer.emit();
  }
}
