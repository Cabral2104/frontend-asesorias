import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../services/admin.service';
import { FormsModule } from '@angular/forms'; // <--- Necesario para ngModel

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule], // <--- Agregamos FormsModule
  template: `
    <div class="min-h-screen bg-gray-50 p-8">
      
      <div class="max-w-7xl mx-auto">
        <div class="mb-8 flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 class="text-3xl font-bold text-gray-800">Panel de Control</h1>
              <p class="text-sm text-gray-500 mt-1">Bienvenido, Administrador</p>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div class="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500 flex items-center justify-between transition-transform hover:scale-105">
            <div>
                <p class="text-gray-500 text-xs uppercase font-bold tracking-wider">Usuarios Registrados</p>
                <p class="text-3xl font-extrabold text-gray-800 mt-1">{{ stats.usuarios }}</p>
            </div>
            <div class="p-3 bg-blue-50 rounded-full text-blue-500">
                <span class="text-2xl">👥</span>
            </div>
          </div>

          <div class="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500 flex items-center justify-between transition-transform hover:scale-105">
            <div>
                <p class="text-gray-500 text-xs uppercase font-bold tracking-wider">Solicitudes Totales</p>
                <p class="text-3xl font-extrabold text-gray-800 mt-1">{{ stats.solicitudes_total }}</p>
            </div>
            <div class="p-3 bg-green-50 rounded-full text-green-500">
                <span class="text-2xl">📄</span>
            </div>
          </div>

          <div class="bg-white p-6 rounded-xl shadow-sm border-l-4 border-yellow-500 flex items-center justify-between transition-transform hover:scale-105">
            <div>
                <p class="text-gray-500 text-xs uppercase font-bold tracking-wider">En Proceso / Activas</p>
                <p class="text-3xl font-extrabold text-gray-800 mt-1">{{ stats.solicitudes_activas }}</p>
            </div>
            <div class="p-3 bg-yellow-50 rounded-full text-yellow-500">
                <span class="text-2xl">⏳</span>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
          
          <div class="px-6 py-4 border-b border-gray-200 bg-white flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
                <h2 class="text-lg font-bold text-gray-800">Desglose de Solicitudes</h2>
                <p class="text-sm text-gray-500">Gestión de trámites</p>
            </div>

            <div class="flex items-center gap-3">
                <div class="relative">
                    <select 
                        [(ngModel)]="filterState" 
                        (change)="onFilterChange()"
                        class="appearance-none bg-gray-50 border border-gray-300 text-gray-700 py-2 px-4 pr-8 rounded leading-tight focus:outline-none focus:bg-white focus:border-blue-500 text-sm font-medium">
                        <option value="">📋 Ver Todas</option>
                        <option value="Abierta">🔵 Abiertas</option>
                        <option value="En Proceso">🟡 En Proceso</option>
                        <option value="Finalizada">🟢 Finalizadas</option>
                        <option value="Rechazada">🔴 Rechazadas</option>
                    </select>
                    <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                        <svg class="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                </div>

                <button (click)="cargarSolicitudes(currentPage)" class="bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-800 px-4 py-2 rounded-md text-sm font-bold transition flex items-center gap-2">
                    🔄 Actualizar
                </button>
            </div>
          </div>

          <div *ngIf="isLoading" class="p-12 text-center text-gray-500 flex flex-col items-center">
            <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mb-3"></div>
            <p>Filtrando y cargando datos...</p>
          </div>

          <div *ngIf="!isLoading && solicitudes.length > 0" class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">ID</th>
                  <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Estudiante ID</th>
                  <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Tema / Asunto</th>
                  <th class="px-6 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">Estado</th>
                  <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Fecha</th>
                  <th class="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Acciones</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr *ngFor="let sol of solicitudes" class="hover:bg-blue-50 transition-colors duration-150">
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">#{{ sol.id }}</td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span class="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded border border-gray-200">
                       ID: {{ sol.estudiante_id }}
                    </span>
                  </td>
                  <td class="px-6 py-4 text-sm text-gray-600 font-medium">
                    {{ sol.tema || 'Sin tema especificado' }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-center">
                    <span class="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full border shadow-sm"
                        [ngClass]="{
                            'bg-green-100 text-green-700 border-green-200': sol.estado === 'Finalizada' || sol.estado === 'Resuelta' || sol.estado === 'Aprobada',
                            'bg-yellow-50 text-yellow-700 border-yellow-200': sol.estado === 'Pendiente' || sol.estado === 'En Proceso' || sol.estado === 'Abierta',
                            'bg-red-50 text-red-700 border-red-200': sol.estado === 'Rechazada' || sol.estado === 'Cerrada'
                        }">
                      {{ sol.estado }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ sol.fecha_creacion | date:'dd MMM yyyy' }}
                    <span class="block text-xs text-gray-400">{{ sol.fecha_creacion | date:'shortTime' }}</span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button class="text-blue-600 hover:text-blue-900 font-bold hover:underline">Ver Detalles</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div *ngIf="!isLoading && solicitudes.length === 0" class="p-16 text-center text-gray-500 bg-gray-50">
            <p class="text-5xl mb-4">🔍</p>
            <h3 class="text-lg font-medium text-gray-900">No se encontraron solicitudes</h3>
            <p class="mt-1 text-sm text-gray-500">
              No hay solicitudes con el estado <span class="font-bold">"{{ filterState || 'Cualquiera' }}"</span> actualmente.
            </p>
            <button (click)="filterState = ''; onFilterChange()" class="mt-6 text-blue-600 hover:underline text-sm font-bold">
                Limpiar filtros
            </button>
          </div>

          <div *ngIf="solicitudes.length > 0" class="bg-white px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span class="text-sm text-gray-700">
              Página <span class="font-bold text-gray-900">{{ currentPage }}</span> de <span class="font-bold text-gray-900">{{ totalPages }}</span>
              <span class="text-gray-300 mx-2">|</span>
              Total: {{ totalRecords }} registros
            </span>

            <div class="inline-flex rounded-md shadow-sm isolate">
              <button 
                (click)="prevPage()" 
                [disabled]="currentPage === 1"
                class="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-10 disabled:opacity-50 disabled:cursor-not-allowed rounded-l-md">
                ← Anterior
              </button>
              <button 
                (click)="nextPage()" 
                [disabled]="currentPage === totalPages"
                class="relative -ml-px inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-10 disabled:opacity-50 disabled:cursor-not-allowed rounded-r-md">
                Siguiente →
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  `
})
export class AdminDashboardComponent implements OnInit {
  // Datos
  stats: any = { usuarios: 0, solicitudes_total: 0, solicitudes_activas: 0 };
  solicitudes: any[] = []; 

  // Configuración de Filtros y Paginación
  filterState: string = ''; // Estado inicial vacío (Muestra todo)
  currentPage: number = 1;
  pageSize: number = 10;
  totalRecords: number = 0;
  totalPages: number = 1;
  
  // Estado de la UI
  isLoading: boolean = false;

  constructor(
    private adminService: AdminService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.cargarStats();
    this.cargarSolicitudes(this.currentPage);
  }

  // --- LOGICA DE FILTRO ---
  
  onFilterChange() {
    // Al cambiar el filtro, siempre volvemos a la página 1 para evitar errores
    // (ej: si estás en la pag 10 y filtras por algo que solo tiene 2 registros)
    this.currentPage = 1;
    this.cargarSolicitudes(this.currentPage);
  }

  // --- CARGA DE DATOS ---

  cargarStats() {
    this.adminService.getStats().subscribe({
      next: (data) => {
        this.stats = data;
        this.cd.detectChanges();
      },
      error: (err) => console.error("Error al cargar estadísticas:", err)
    });
  }

  cargarSolicitudes(page: number) {
    this.isLoading = true;
    this.cd.detectChanges(); // Mostrar spinner inmediatamente
    
    // Enviamos el filtro al servicio solo si tiene valor
    const estadoParam = this.filterState ? this.filterState : undefined;

    this.adminService.getSolicitudes(page, this.pageSize, estadoParam).subscribe({
      next: (res) => {
        this.solicitudes = res.data || [];
        this.totalRecords = res.total;
        this.totalPages = res.total_pages;
        this.currentPage = res.page;
        
        this.isLoading = false;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error("Error al cargar solicitudes:", err);
        this.isLoading = false;
        this.cd.detectChanges();
      }
    });
  }

  // --- CONTROLES DE PAGINACIÓN ---

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.cargarSolicitudes(this.currentPage + 1);
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.cargarSolicitudes(this.currentPage - 1);
    }
  }
}