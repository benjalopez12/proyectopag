import { Component } from '@angular/core';
import { CarritoService } from '../../servicios/carrito.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Producto } from '../../modelos/producto.model';
import { FavoritosService } from '../../servicios/favoritos.service';
import { FormsModule } from '@angular/forms'; // 👈 Import necesario para [(ngModel)]

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule], // 👈 Asegurate de incluir FormsModule
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css'] // 👈 corregido: era styleUrl (incorrecto)
})
export class ProductosComponent {
  // Lista original de productos
  Productos: Producto[] = [
    {
      id: 1,
      nombre: "Camisa de algodón",
      descripcion: "Camisa algodón 100% cómoda y fresca",
      precio: 29.99,
      imagen: "/1.png",
      disponibilidad: true,
    },
    {
      id: 2,
      nombre: "Pantalón de lana",
      descripcion: "Pantalón de lana de oveja cosechada",
      precio: 23.99,
      imagen: "/2.png",
      disponibilidad: true,
    },
    {
      id: 3,
      nombre: "Campera de cuero",
      descripcion: "Campera de cuero de vaca negra 100% piolón",
      precio: 39.99,
      imagen: "/3.png",
      disponibilidad: true,
    },
    {
      id: 4,
      nombre: "Borcegos de cocodrilo",
      descripcion: "Borcegos piel de cocodrilo, cocodrilo de Berazategui",
      precio: 59.99,
      imagen: "/4.png",
      disponibilidad: true,
    },
    {
      id: 5,
      nombre: "Medias de piel de mono albino",
      descripcion: "Medias súper cómodas con piel de mono albino, muy calentitas",
      precio: 20.99,
      imagen: "/5.png",
      disponibilidad: true,
    },
    {
      id: 6,
      nombre: "Guantes piel de gallina",
      descripcion: "Guantes de piel de gallina, muy calentitos y cómodos",
      precio: 13.99,
      imagen: "/6.png",
      disponibilidad: true
    },
    {
      id: 7,
      nombre: "Zapatillas de T-Rex",
      descripcion: "Zapatilla de piel de dinosaurio T-Rex, ¡muy buenas!",
      precio: 110.00,
      imagen: "/7.png",
      disponibilidad: true
    },
    {
      id: 8,
      nombre: "Buzo de piel de perrín",
      descripcion: "Buzo con piel del perro de Valentina",
      precio: 10.00,
      imagen: "/8.png",
      disponibilidad: true
    },
    {
      id: 9,
      nombre: "Remera boxyfit",
      descripcion: "Remeras corte boxy con diseños",
      precio: 20.99,
      imagen: "/9.png",
      disponibilidad: true
    }
  ];

  // Texto del input de búsqueda
  textoFiltroActual: string = '';

  // Lista filtrada (la que se muestra)
  ProductosFiltrados: Producto[] = [...this.Productos];

  constructor(
    private carritoService: CarritoService,
    private favoritosService: FavoritosService
  ) {}

  // Filtro por texto (nombre o descripción)
  buscar() {
    const filtro = this.textoFiltroActual.toLowerCase().trim();
    if (!filtro) {
      this.ProductosFiltrados = [...this.Productos];
    } else {
      this.ProductosFiltrados = this.Productos.filter(p =>
        p.nombre.toLowerCase().includes(filtro) ||
        p.descripcion.toLowerCase().includes(filtro)
      );
    }
  }

  // Limpiar campo de búsqueda
  limpiarFiltro() {
    this.textoFiltroActual = '';
    this.buscar();
  }

  // Agregar al carrito
  agregarp(producto: Producto) {
    this.carritoService.agregarAlCarrito(producto);
    alert("Producto agregado al carrito");
  }

  // Agregar a favoritos
  agregarf(producto: Producto) {
    this.favoritosService.agregarAFavoritos(producto);
    alert("Producto agregado a favoritos");
  }
}
