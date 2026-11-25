import { JsonPipe, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form-user',
  imports: [ReactiveFormsModule, JsonPipe, NgIf],
  templateUrl: './form-user.component.html',
  styleUrl: './form-user.component.css',
})
export class FormUserComponent {
  form = new FormGroup({
    nome: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    endereco: new FormGroup({
      rua: new FormControl('', Validators.required),
      cidade: new FormControl('', Validators.required),
    }),
  });

  get f() {
    return this.form.controls;
  }

  get e() {
    return (this.form.get('endereco') as FormGroup).controls;
  }

  onSubmit(): void {
    if (this.form.valid) {
      alert('Formulário enviado: ' + JSON.stringify(this.form.value));
      this.form.reset();
    }
  }
}
