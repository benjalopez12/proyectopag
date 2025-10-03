import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FavoritosService } from '../../servicios/favoritos.service';
import { Producto } from '../../modelos/producto.model';
import { CarritoService } from '../../servicios/carrito.service';

@Component({
  selector: 'app-favoritos',
  standalone: true, // Asegúrate de que sea standalone si tu configuración lo requiere
  imports: [CommonModule, FormsModule],
  templateUrl: './favoritos.component.html',
  styleUrl: './favoritos.component.css'
})
export class FavoritosComponent implements OnInit {
  // Arreglo que guarda los productos favoritos (ahora es solo Producto[], sin cantidad)
  productosEnFavoritos: Producto[] = [];

  // Inyectamos los servicios en el constructor
  constructor(private favoritosService: FavoritosService, private carritoService: CarritoService) { }

  // Método que se ejecuta cuando el componente se inicializa
  ngOnInit(): void {
    // Nos suscribimos al observable de FAVORITOS del servicio para mantener actualizada la lista
    this.favoritosService.favoritos$.subscribe((productos) => {
      this.productosEnFavoritos = productos;
    });
  }

  // Método para eliminar completamente un producto de favoritos
  eliminarDeFavoritos(productoId: number) { // Renombrado para mayor claridad y consistencia
    this.favoritosService.eliminarDeFavoritos(productoId);
  }

  // Método para vaciar toda la lista de favoritos
  vaciarFavoritos() {
    this.favoritosService.vaciarFavoritos();
  }

  // Método para agregar un producto de favoritos al carrito
  agregarp(producto: Producto) {
    // Llama al método del servicio para agregar el producto al carrito
    this.carritoService.agregarAlCarrito(producto);
    // Muestra mensaje de confirmación al usuario
    alert("Producto agregado al carrito"); // Considera reemplazar alert() por un modal personalizado
  }
}
