import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gray-100">
      <div class="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 class="text-2xl font-bold mb-6 text-center text-blue-600">Iniciar Sesión</h2>
        
        <form (ngSubmit)="onSubmit()">
          <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2">Email</label>
            <input 
              type="email" 
              [(ngModel)]="email" 
              name="email" 
              class="w-full p-2 border rounded focus:outline-none focus:border-blue-500"
              required>
          </div>
          
          <div class="mb-6">
            <label class="block text-gray-700 text-sm font-bold mb-2">Contraseña</label>
            <input 
              type="password" 
              [(ngModel)]="password" 
              name="password" 
              class="w-full p-2 border rounded focus:outline-none focus:border-blue-500"
              required>
          </div>

          <button 
            type="submit" 
            class="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700 transition duration-300">
            Ingresar
          </button>
        </form>

        <p class="mt-4 text-center text-sm">
          ¿No tienes cuenta? <a routerLink="/register" class="text-blue-500">Regístrate</a>
        </p>
      </div>
    </div>
  `,
  styles: []
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    this.authService.login({ email: this.email, password: this.password })
      .subscribe({
        next: (res) => {
          alert(`Bienvenido ${res.nombre} (${res.rol})`);
          // Redirigir según rol (implementaremos las rutas después)
          if (res.rol === 'Admin') this.router.navigate(['/admin']);
          else if (res.rol === 'Asesor') this.router.navigate(['/asesor']);
          else this.router.navigate(['/estudiante']);
        },
        error: (err) => {
          alert('Error: Credenciales incorrectas');
          console.error(err);
        }
      });
  }
}