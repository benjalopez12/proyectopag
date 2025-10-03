import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contacto',
  imports:[CommonModule],
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.css']
})
export class ContactoComponent {
  form = {
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  };

  enviarMensaje() {
    console.log("Formulario enviado:", this.form);
    // Podés conectar esto con un servicio para enviar los datos por email, etc.
  }
}
