import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../services/admin.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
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
           <div class="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
               <p class="text-gray-500 text-xs font-bold">USUARIOS</p>
               <p class="text-3xl font-extrabold">{{ stats.usuarios }}</p>
           </div>
           <div class="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
               <p class="text-gray-500 text-xs font-bold">SOLICITUDES</p>
               <p class="text-3xl font-extrabold">{{ stats.solicitudes_total }}</p>
           </div>
           <div class="bg-white p-6 rounded-xl shadow-sm border-l-4 border-yellow-500">
               <p class="text-gray-500 text-xs font-bold">ACTIVAS</p>
               <p class="text-3xl font-extrabold">{{ stats.solicitudes_activas }}</p>
           </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
          
          <div class="px-6 py-4 border-b border-gray-200 bg-white flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
                <h2 class="text-lg font-bold text-gray-800">Desglose de Solicitudes</h2>
            </div>

            <div class="flex flex-wrap items-center gap-3">
                <div class="relative">
                    <select [(ngModel)]="filterState" (change)="onFilterChange()" class="appearance-none bg-gray-50 border border-gray-300 text-gray-700 py-2 px-4 pr-8 rounded leading-tight focus:outline-none focus:bg-white focus:border-blue-500 text-sm font-medium">
                        <option value="">📋 Ver Todas</option>
                        <option value="Abierta">🔵 Abiertas</option>
                        <option value="En Proceso">🟡 En Proceso</option>
                        <option value="Finalizada">🟢 Finalizadas</option>
                        <option value="Rechazada">🔴 Rechazadas</option>
                    </select>
                    <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                        <svg class="fill-current h-4 w-4" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                </div>

                <div class="relative">
                    <button (click)="toggleMenu()" 
                            class="bg-green-600 text-white hover:bg-green-700 px-4 py-2 rounded-md text-sm font-bold transition flex items-center gap-2 shadow-sm">
                        📥 Exportar
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                    </button>

                    <div *ngIf="showExportMenu" 
                         class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-xl py-1 z-50 border border-gray-200">
                        <button (click)="descargarReporte('pdf')" class="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2 border-b border-gray-100">
                           📄 PDF <span class="text-xs text-gray-400">(Gráficas)</span>
                        </button>
                        <button (click)="descargarReporte('csv')" class="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2">
                           📊 CSV <span class="text-xs text-gray-400">(Excel)</span>
                        </button>
                        <button (click)="descargarReporte('json')" class="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2">
                           💻 JSON
                        </button>
                        <button (click)="descargarReporte('xml')" class="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2">
                           🌐 XML
                        </button>
                    </div>
                </div>

                <button (click)="cargarSolicitudes(currentPage)" class="bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-2 rounded-md font-bold transition">🔄</button>
            </div>
          </div>

          <div *ngIf="isLoading" class="p-12 text-center text-gray-500">
            <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto mb-3"></div>
            <p>Cargando datos...</p>
          </div>

          <div *ngIf="!isLoading && solicitudes.length > 0" class="overflow-x-auto min-h-[300px]">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">ID</th>
                  <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Estudiante ID</th>
                  <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Tema</th>
                  <th class="px-6 py-3 text-center text-xs font-bold text-gray-500 uppercase">Estado</th>
                  <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Fecha</th>
                  <th class="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase">Acciones</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr *ngFor="let sol of solicitudes" class="hover:bg-blue-50 transition-colors">
                  <td class="px-6 py-4 text-sm font-bold text-gray-900">#{{ sol.id }}</td>
                  <td class="px-6 py-4 text-sm text-gray-900">{{ sol.estudiante_id }}</td>
                  <td class="px-6 py-4 text-sm text-gray-600">{{ sol.tema }}</td>
                  <td class="px-6 py-4 text-center">
                    <span class="px-3 py-1 text-xs font-bold rounded-full border"
                        [ngClass]="{
                            'bg-green-100 text-green-700 border-green-200': sol.estado === 'Finalizada' || sol.estado === 'Aprobada',
                            'bg-yellow-50 text-yellow-700 border-yellow-200': sol.estado === 'Pendiente' || sol.estado === 'En Proceso' || sol.estado === 'Abierta',
                            'bg-red-50 text-red-700 border-red-200': sol.estado === 'Rechazada'
                        }">
                      {{ sol.estado }}
                    </span>
                  </td>
                  <td class="px-6 py-4 text-sm text-gray-500">
                    {{ sol.created_at | date:'dd/MM/yyyy' }}
                  </td>
                  <td class="px-6 py-4 text-right">
                    <button class="text-blue-600 hover:underline font-bold text-sm">Ver</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
           <div *ngIf="!isLoading && solicitudes.length > 0" class="bg-white px-6 py-4 border-t border-gray-200 flex justify-between items-center">
             <span class="text-sm text-gray-600">Pág {{ currentPage }} de {{ totalPages }}</span>
             <div class="flex gap-2">
                <button (click)="prevPage()" [disabled]="currentPage===1" class="px-3 py-1 border rounded disabled:opacity-50">Anterior</button>
                <button (click)="nextPage()" [disabled]="currentPage===totalPages" class="px-3 py-1 border rounded disabled:opacity-50">Siguiente</button>
             </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AdminDashboardComponent implements OnInit {
  stats: any = {};
  solicitudes: any[] = [];
  filterState: string = '';
  currentPage: number = 1;
  pageSize: number = 10;
  totalRecords: number = 0;
  totalPages: number = 1;
  isLoading: boolean = false;
  
  // Variable para controlar el menú
  showExportMenu: boolean = false;

  constructor(private adminService: AdminService, private cd: ChangeDetectorRef) {}

  ngOnInit() {
    this.cargarStats();
    this.cargarSolicitudes(1);
  }

  // --- ARREGLO DEL MENÚ ---
  toggleMenu() {
    this.showExportMenu = !this.showExportMenu;
  }

  // --- DESCARGA OPTIMIZADA ---
  descargarReporte(formato: 'pdf' | 'csv' | 'json' | 'xml') {
    // 1. Cerramos el menú inmediatamente
    this.showExportMenu = false;
    
    // NO activamos isLoading general para no "parpadear" la tabla
    // El navegador manejará la descarga en segundo plano
    
    this.adminService.exportData(formato, this.filterState || undefined).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        const dateStr = new Date().toISOString().split('T')[0];
        link.download = `reporte_${dateStr}.${formato}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      },
      error: (err) => alert('Error en la descarga.')
    });
  }

  // ... Resto de métodos de carga y paginación iguales ...
  onFilterChange() { this.currentPage = 1; this.cargarSolicitudes(1); }
  cargarStats() { this.adminService.getStats().subscribe(d => {this.stats = d; this.cd.detectChanges()}); }
  cargarSolicitudes(page: number) {
      this.isLoading = true;
      this.adminService.getSolicitudes(page, this.pageSize, this.filterState || undefined).subscribe({
          next: (res) => {
              this.solicitudes = res.data;
              this.totalRecords = res.total;
              this.totalPages = res.total_pages;
              this.currentPage = res.page;
              this.isLoading = false;
              this.cd.detectChanges();
          },
          error: () => this.isLoading = false
      });
  }
  nextPage() { if(this.currentPage < this.totalPages) this.cargarSolicitudes(this.currentPage+1); }
  prevPage() { if(this.currentPage > 1) this.cargarSolicitudes(this.currentPage-1); }
}