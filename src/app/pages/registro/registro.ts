import { Component } from '@angular/core';
import { Router } from '@angular/router'; // Importa Routerimport { Autenticacion } from '../../services/autenticacion';
import { Autenticacion } from '../../services/autenticacion';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registro',
  imports: [FormsModule],
  templateUrl: './registro.html',
  styleUrls: ['./registro.css']
})
export class Registro {
  nombre: string = '';
  edad: number = 0;
  email: string = '';
  password: string = '';
  ciudad: string = '';

  // Inyecta Router en el constructor
  constructor(private authService: Autenticacion, private router: Router) { }

  registro(form: any) {
    if (form.valid) {
      const userData = {
        nombre: this.nombre,
        edad: this.edad,
        email: this.email,
        password: this.password,
        ciudad: this.ciudad, // Añade la ciudad según tu formulario
      };

      this.authService.registerUser(userData).subscribe({
        next: (response) => {
          console.log('Registro exitoso', response);
          // Redirigir a login después de registro exitoso
          this.router.navigate(['/login']);
        },
        error: (error) => {
          console.error('Error en registro', error);
          // Puedes manejar errores aquí (mostrar mensaje al usuario, etc.)
        }
      });
    }
  }
}