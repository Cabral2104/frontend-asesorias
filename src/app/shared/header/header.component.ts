import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="bg-white shadow-lg fixed w-full z-50 top-0">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <a routerLink="/" class="flex-shrink-0 flex items-center gap-2">
              <div class="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">L</div>
              <span class="font-bold text-xl text-gray-800">Lumina</span>
            </a>
          </div>

          <div class="hidden md:flex items-center space-x-4">
            <a routerLink="/" routerLinkActive="text-blue-600" [routerLinkActiveOptions]="{exact: true}" class="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md font-medium transition">Inicio</a>
            
            <ng-container *ngIf="!authService.isAuthenticated">
              <a routerLink="/login" class="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md font-medium transition">Iniciar Sesión</a>
              <a routerLink="/register" class="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition shadow">Registrarse</a>
            </ng-container>

            <ng-container *ngIf="authService.isAuthenticated">
              <a [routerLink]="dashboardRoute" class="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md font-medium">Mi Panel</a>
              <button (click)="logout()" class="text-red-500 hover:text-red-700 px-3 py-2 font-medium">Salir</button>
            </ng-container>
          </div>
        </div>
      </div>
    </nav>
    <div class="h-16"></div>
  `
})
export class HeaderComponent {
  constructor(public authService: AuthService) {}

  get dashboardRoute(): string {
    const role = this.authService.currentRole;
    if (role === 'Admin') return '/admin';
    if (role === 'Asesor') return '/asesor';
    return '/estudiante';
  }

  logout() {
    this.authService.logout();
    location.reload(); // Recarga simple para limpiar estado
  }
}