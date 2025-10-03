import { Injectable } from '@angular/core';
import { Producto } from '../modelos/producto.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FavoritosService {
  // Creamos un BehaviorSubject que mantiene el estado de los favoritos como un arreglo de Productos
  // Se inicializa cargando los favoritos desde localStorage si existen, o con un arreglo vacío
  private _favoritos = new BehaviorSubject<Producto[]>(this.loadFavoritosFromLocalStorage());

  // Observable público que permite suscribirse a los cambios en la lista de favoritos
  // ¡Este es el observable que tu NavComponent debe usar!
  public readonly favoritos$: Observable<Producto[]> = this._favoritos.asObservable();

  constructor() { } // El constructor ya no necesita cargar desde localStorage aquí, lo hace el BehaviorSubject directamente

  // Método para cargar los favoritos desde localStorage
  private loadFavoritosFromLocalStorage(): Producto[] {
    try {
      const storedFavoritos = localStorage.getItem('favoritos');
      return storedFavoritos ? JSON.parse(storedFavoritos) : [];
    } catch (e) {
      console.error("Error al cargar favoritos desde localStorage:", e);
      // Si hay un error al parsear, limpiamos el localStorage para evitar problemas futuros
      localStorage.removeItem('favoritos');
      return [];
    }
  }

  // Método privado para guardar los favoritos en localStorage
  private saveFavoritosToLocalStorage(favoritos: Producto[]) {
    localStorage.setItem('favoritos', JSON.stringify(favoritos));
  }

  // Método para agregar un producto a favoritos
  agregarAFavoritos(producto: Producto) {
    // Obtenemos el valor actual de la lista de favoritos
    const currentFavoritos = this._favoritos.getValue();

    // Verificamos si el producto ya existe en favoritos para evitar duplicados
    if (!currentFavoritos.some(p => p.id === producto.id)) {
      // Si el producto no existe, lo agregamos a la lista
      const updatedFavoritos = [...currentFavoritos, producto];
      // Emitimos la nueva lista de favoritos para actualizar el estado
      this._favoritos.next(updatedFavoritos);
      // Guardamos la lista actualizada en localStorage
      this.saveFavoritosToLocalStorage(updatedFavoritos);
    }
    // Si el producto ya existe, no hacemos nada (no se incrementa cantidad en favoritos)
  }

  // Método para eliminar un producto de favoritos por su ID
  eliminarDeFavoritos(productoId: number) {
    // Filtramos la lista de favoritos para excluir el producto con el ID especificado
    const currentFavoritos = this._favoritos.getValue();
    const updatedFavoritos = currentFavoritos.filter(p => p.id !== productoId);
    // Actualizamos la lista de favoritos
    this._favoritos.next(updatedFavoritos);
    // Guardamos la lista actualizada en localStorage
    this.saveFavoritosToLocalStorage(updatedFavoritos);
  }

  // Método para vaciar completamente la lista de favoritos
  vaciarFavoritos() {
    // Emitimos un arreglo vacío para limpiar los favoritos
    this._favoritos.next([]);
    // Guardamos el estado vacío en localStorage
    this.saveFavoritosToLocalStorage([]);
  }

  // Método para verificar si un producto ya está en favoritos
  esFavorito(productoId: number): boolean {
    return this._favoritos.getValue().some(p => p.id === productoId);
  }
}
