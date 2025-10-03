import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registro',
  standalone:true,
  imports:[FormsModule],
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent {

  constructor(private router: Router) {}

  registrarse() {
    alert('Registro simulado exitosamente');
    this.router.navigate(['/inicio-sesion']); // redirige al login
  }

  irAInicioSesion() {
    this.router.navigate(['/login']); // redirige al login
  }
}
