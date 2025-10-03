import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inicio-sesion',
  standalone:true,
  imports:[FormsModule],
  templateUrl: './inicio-sesion.component.html',
  styleUrls: ['./inicio-sesion.component.css']
})
export class InicioSesionComponent {

  constructor(private router: Router) {}

  iniciarSesion() {
    alert('Sesión iniciada (simulada)');
    this.router.navigate(['/inicio']); // redirige a inicio (o lo que quieras)
  }

  irARegistro() {
    this.router.navigate(['/registro']); // redirige a la ruta de registro
  }
}
