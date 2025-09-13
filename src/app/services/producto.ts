import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Cambiamos la interfaz a IPlato (o PlatoInterface)
export interface IPlato {
  id?: number;
  nombre: string;
  categoria: string;
  chef: string;
  anio: number;
  tiempoPreparacion: number;
  descripcion: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/productos';

  getProductos(): Observable<IPlato[]> {
    return this.http.get<IPlato[]>(this.apiUrl);
  }

  crearProducto(producto: IPlato): Observable<IPlato> {
    return this.http.post<IPlato>(this.apiUrl, producto);
  }

  eliminarProducto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}