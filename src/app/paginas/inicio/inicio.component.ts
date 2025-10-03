import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Producto } from '../../modelos/producto.model';

@Component({
  selector: 'app-inicio',
  imports:[CommonModule,RouterModule],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent {
  mostrarDescripcionDetallada = false;

toggleDescripcion() {
  this.mostrarDescripcionDetallada = !this.mostrarDescripcionDetallada;
}
 Productos: Producto[] = [
    {
      id: 1,
      nombre: "Camisa de algodon",
      descripcion: "Camisa algodon 100% comoda y fresca",
      precio: 29.99,
      imagen: "/1.png",
      disponibilidad: true,
    },
    {
      id: 2,
      nombre: "Pantalon de lana",
      descripcion: "Pantalon de lana de oveja cosechada",
      precio: 23.99,
      imagen: "/2.png",
      disponibilidad: true,
    },
    {
      id: 3,
      nombre: "Campera de cuero",
      descripcion: "Campera de cuero de vaca negra 100% piolon",
      precio: 39.99,
      imagen: "/3.png",
      disponibilidad: true,
    },]
}
