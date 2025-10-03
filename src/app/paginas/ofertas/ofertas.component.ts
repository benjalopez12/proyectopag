import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Producto } from '../../modelos/producto.model';
import { CarritoService } from '../../servicios/carrito.service';
import { FavoritosService } from '../../servicios/favoritos.service'; // << AÑADIDO

@Component({
  selector: 'app-ofertas',
  standalone:true,
  imports: [CommonModule, RouterModule,],
  templateUrl: './ofertas.component.html',
  styleUrl: './ofertas.component.css'
})
export class OfertasComponent {
Productos: Producto[] = [
   {
    id: 1,
    nombre: "Camisa de algodon",
    descripcion: "Camisa algodon 100% comoda y fresca",
    precio: 29.99,
    imagen: "/1.png",
    disponibilidad:true,
   },
   {
      id: 2,
      nombre: "Pantalon de lana",
      descripcion: "Pantalon de lana de oveja cosechada",
      precio: 23.99,
      imagen: "/2.png",
      disponibilidad:false,
   },
   {
      id: 3,
      nombre: "Campera de cuero",
      descripcion: "Campera de cuero de vaca negra 100% piolon",
      precio: 39.99,
      imagen: "/3.png",
      disponibilidad:true,
   },
    {
      id: 4,
      nombre: "Borcejos de cocodrilo",
      descripcion: "Borcejos piel de cocodrilo, cocodrilo de berazategi",
      precio: 59.99,
      imagen: "/4.png",
      disponibilidad:true,
    },
   {
      id: 5,
      nombre: "Medias de piel de mono albino",
      descripcion: "Medias super comodas con piel de mono albino muy comodas y calentitas",
      precio: 20.99,
      imagen: "/5.png",
      disponibilidad:false,
   },
   {
    id: 6,
    nombre: "Guantes piel de gallina",
    descripcion: "guantes de piel de gallina muy calentitas y comodas",
    precio: 13.99,
    imagen: "/6.png",
    disponibilidad:false,
 },
 {
  id: 7,
  nombre: "Zapatillas de trex",
  descripcion: "Zapatilla de piel de dinosoaurio trex, muy buenas!",
  precio: 110.00,
  imagen: "/7.png",
  disponibilidad:true
},
{
  id: 8,
  nombre: "Buzo de piel de perrin",
  descripcion: "Buzo con  piel de el perro de valentina",
  precio: 10.00,
  imagen: "/8.png",
  disponibilidad:false,
},
{
  id: 9,
  nombre: "Remera boxyfit",
  descripcion: "Remeras corte boxy con diseños",
  precio: 20.99,
  imagen: "/9.png",
  disponibilidad:true
}
  ]
    // Inyectamos ambos servicios en el constructor
    constructor(
      private carritoService: CarritoService,
      private favoritosService: FavoritosService // << AÑADIDO
    ) { }

    // Método para agregar un producto al carrito
    agregar(producto: Producto) {
      // Se corrigió el nombre del método a camelCase: agregarAlCarrito
      this.carritoService.agregarAlCarrito(producto);
      alert("Producto agregado al carrito");
    }

    // << NUEVO MÉTODO AÑADIDO >>
    // Método para agregar un producto a favoritos
    agregarf(producto: Producto) {
      this.favoritosService.agregarAFavoritos(producto);
      alert("Producto agregado a favoritos");
    }
}