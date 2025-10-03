import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CarritoService } from '../../servicios/carrito.service';
import { Producto } from '../../modelos/producto.model';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent implements OnInit {
  // Variable que almacena la cantidad total de productos en el carrito
  cantidadProductos: number = 0;

  // Indica si el modo oscuro está activado
  modoOscuroActivado = false;

  constructor(private carritoService: CarritoService) {}

  ngOnInit(): void {
    this.carritoService.carrito$.subscribe({
      next: (productos) => {
        this.cantidadProductos = productos.reduce((total, item) => total + item.cantidad, 0);
      },
      error: (err) => {
        console.error('Error al obtener el carrito', err);
        this.cantidadProductos = 0;
      }
    });

    if (typeof window !== 'undefined' && window.localStorage) {
      this.modoOscuroActivado = localStorage.getItem('modoOscuro') === 'true';
    }

    this.aplicarModoOscuro();
  }

  alternarModoOscuro(): void {
    this.modoOscuroActivado = !this.modoOscuroActivado;
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('modoOscuro', String(this.modoOscuroActivado));
    }
    this.aplicarModoOscuro();
  }

  private aplicarModoOscuro() {
    // Verificamos que estemos en un entorno donde existe 'document' (es decir, en el navegador)
    if (typeof document !== 'undefined') {
      
      // Si el modo oscuro está activado...
      if (this.modoOscuroActivado) {
        // ...agregamos la clase 'dark-mode' al body del documento
        // Esto hace que se apliquen todos los estilos definidos en CSS para el modo oscuro
        document.body.classList.add('dark-mode');
      } else {
        // Si el modo oscuro NO está activado, quitamos la clase 'dark-mode' del body
        // Así vuelve al modo claro
        document.body.classList.remove('dark-mode');
      }
 }
  }
}
