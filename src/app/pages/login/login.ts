import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router'; // Importa Router
import { Autenticacion } from '../../services/autenticacion';
import { LoginA } from '../../services/login-a';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  servicio = inject(Autenticacion)
  servicio2 = inject(LoginA)
  private router = inject(Router); // Inyecta Router

  email = ""
  password = ""

  login(datos: NgForm) {
    this.servicio.loginUser(datos.value).subscribe({
      next: (p) => {
        if (p.accessToken) {
          this.servicio2.login();
          // Redirigir a producto después de login exitoso
          this.router.navigate(['/producto']);
        }
      },
      error: (error) => {
        console.error('Error en login:', error);
        // Puedes manejar errores aquí (mostrar mensaje al usuario)
      }
    });
  }
}