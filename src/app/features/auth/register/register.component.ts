import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gray-100">
      <div class="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 class="text-2xl font-bold mb-6 text-center text-green-600">Crear Cuenta</h2>
        
        <form (ngSubmit)="onSubmit()">
          <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2">Nombre Completo</label>
            <input 
              type="text" 
              [(ngModel)]="nombre_completo" 
              name="nombre_completo" 
              class="w-full p-2 border rounded focus:outline-none focus:border-green-500"
              required>
          </div>

          <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2">Email</label>
            <input 
              type="email" 
              [(ngModel)]="email" 
              name="email" 
              class="w-full p-2 border rounded focus:outline-none focus:border-green-500"
              required>
          </div>
          
          <div class="mb-6">
            <label class="block text-gray-700 text-sm font-bold mb-2">Contraseña</label>
            <input 
              type="password" 
              [(ngModel)]="password" 
              name="password" 
              class="w-full p-2 border rounded focus:outline-none focus:border-green-500"
              required>
          </div>

          <button 
            type="submit" 
            class="w-full bg-green-600 text-white font-bold py-2 px-4 rounded hover:bg-green-700 transition duration-300">
            Registrarse
          </button>
        </form>

        <p class="mt-4 text-center text-sm">
          ¿Ya tienes cuenta? <a routerLink="/login" class="text-green-500">Inicia Sesión</a>
        </p>
      </div>
    </div>
  `,
  styles: []
})
export class RegisterComponent {
  nombre_completo = '';
  email = '';
  password = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    const datos = {
      nombre_completo: this.nombre_completo,
      email: this.email,
      password: this.password
    };

    this.authService.register(datos).subscribe({
      next: () => {
        alert('Registro exitoso. Ahora inicia sesión.');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        alert('Error al registrarse (¿El correo ya existe?)');
        console.error(err);
      }
    });
  }
}