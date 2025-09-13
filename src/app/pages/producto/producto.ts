import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LoginA } from '../../services/login-a';
import { Router } from '@angular/router';
import { ProductoService, IPlato } from '../../services/producto'; // Importa IPlato

@Component({
  selector: 'app-producto',
  imports: [CommonModule, FormsModule],
  templateUrl: './producto.html',
  styleUrl: './producto.css'
})
export class Producto implements OnInit {
  private servicioAuth = inject(LoginA);
  private router = inject(Router);
  private productoServicio = inject(ProductoService);

  // Usa IPlato en lugar de IProducto
  nuevoProducto: IPlato = {
    nombre: '',
    categoria: '',
    chef: '',
    anio: 0,
    tiempoPreparacion: 0,
    descripcion: ''
  };

  productos: IPlato[] = [];
  cargando: boolean = false;

  ngOnInit() {
    this.cargarProductos();
  }

  cargarProductos() {
    this.cargando = true;
    this.productoServicio.getProductos().subscribe({
      next: (productos) => {
        this.productos = productos;
        this.cargando = false;
      },
      error: (error) => {
        console.error('Error cargando platos:', error);
        this.cargando = false;
      }
    });
  }

  agregarProducto() {
    if (this.validarProducto()) {
      this.productoServicio.crearProducto(this.nuevoProducto).subscribe({
        next: (producto) => {
          this.productos.push(producto);
          this.limpiarFormulario();
          this.cargarProductos();
        },
        error: (error) => {
          console.error('Error creando plato:', error);
        }
      });
    }
  }

  eliminarProducto(id: number | undefined) {
    if (id && confirm('¿Estás seguro de eliminar este plato?')) {
      this.productoServicio.eliminarProducto(id).subscribe({
        next: () => {
          this.productos = this.productos.filter(p => p.id !== id);
        },
        error: (error) => {
          console.error('Error eliminando plato:', error);
        }
      });
    }
  }

  validarProducto(): boolean {
    return this.nuevoProducto.nombre.trim() !== '' &&
      this.nuevoProducto.categoria.trim() !== '' &&
      this.nuevoProducto.chef.trim() !== '' &&
      this.nuevoProducto.anio > 0 &&
      this.nuevoProducto.tiempoPreparacion > 0;
  }

  limpiarFormulario() {
    this.nuevoProducto = {
      nombre: '',
      categoria: '',
      chef: '',
      anio: 0,
      tiempoPreparacion: 0,
      descripcion: ''
    };
  }

  logout() {
    this.servicioAuth.logout();
    this.router.navigate(['/home']);
  }
}