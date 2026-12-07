import { Component, output, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-buscador-pokemon',
  imports: [ReactiveFormsModule],
  templateUrl: './buscador-pokemon.html',
})
export class BuscadorPokemon {
  readonly nombreControl = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(2)],
  });

  readonly errorFormulario = signal<string>('');
  readonly buscar = output<string>();
  readonly restablecer = output<void>();

  alEnviar(): void {
    const valor = this.nombreControl.value.trim();
    this.nombreControl.setValue(valor);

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

  alRestablecer(): void {
    this.nombreControl.reset('');
    this.errorFormulario.set('');
    this.restablecer.emit();
  }
}
