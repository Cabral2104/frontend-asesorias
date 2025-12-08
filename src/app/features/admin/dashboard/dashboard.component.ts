import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // <--- Importamos ChangeDetectorRef
import { CommonModule } from '@angular/common';
import { AdminService } from '../services/admin.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gray-100 p-8">
      
      <div class="max-w-7xl mx-auto">
        <h1 class="text-3xl font-bold text-gray-800 mb-8">Panel de Administración</h1>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div class="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
            <p class="text-gray-500 text-sm uppercase font-bold">Total Usuarios</p>
            <p class="text-4xl font-bold text-gray-800">{{ stats.usuarios }}</p>
          </div>
          <div class="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
            <p class="text-gray-500 text-sm uppercase font-bold">Solicitudes Totales</p>
            <p class="text-4xl font-bold text-gray-800">{{ stats.solicitudes_total }}</p>
          </div>
          <div class="bg-white p-6 rounded-lg shadow border-l-4 border-yellow-500">
            <p class="text-gray-500 text-sm uppercase font-bold">Activas Ahora</p>
            <p class="text-4xl font-bold text-gray-800">{{ stats.solicitudes_activas }}</p>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-lg overflow-hidden">
          <div class="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
            <h2 class="text-xl font-bold text-gray-700">Aspirantes a Asesor (Pendientes)</h2>
            <span class="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full">
              {{ postulaciones.length }} pendientes
            </span>
          </div>

          <div *ngIf="postulaciones.length === 0" class="p-10 text-center text-gray-500">
            <p class="text-2xl mb-2">✅</p>
            <p>No hay solicitudes pendientes de revisión.</p>
          </div>

          <div *ngIf="postulaciones.length > 0">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Candidato</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estudios</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Especialidad</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Documento</th>
                  <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr *ngFor="let p of paginatedPostulaciones">
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm font-medium text-gray-900">ID Usuario: {{ p.usuario_id }}</div>
                    <div class="text-sm text-gray-500">Fecha: {{ p.created_at | date:'shortDate' }}</div>
                  </td>
                  <td class="px-6 py-4">
                    <div class="text-sm text-gray-900 font-bold">{{ p.nivel_estudios }}</div>
                    <div class="text-sm text-gray-500">{{ p.institucion }}</div>
                  </td>
                  <td class="px-6 py-4">
                    <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-indigo-100 text-indigo-800">
                      {{ p.especialidad }}
                    </span>
                    <p class="text-xs text-gray-500 mt-1 truncate w-48" title="{{p.experiencia}}">{{ p.experiencia }}</p>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-blue-500">
                    <a [href]="p.documento_url" target="_blank" class="hover:underline flex items-center gap-1">
                      Ver CV 📎
                    </a>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button (click)="resolver(p.id, true)" class="text-green-600 hover:text-green-900 mr-4 font-bold border border-green-200 px-3 py-1 rounded hover:bg-green-50 transition">
                      ✓ Aprobar
                    </button>
                    <button (click)="resolver(p.id, false)" class="text-red-600 hover:text-red-900 font-bold border border-red-200 px-3 py-1 rounded hover:bg-red-50 transition">
                      ✕ Rechazar
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>

            <div *ngIf="postulaciones.length > pageSize" class="flex justify-between items-center bg-gray-50 px-6 py-3 border-t border-gray-200">
              <span class="text-sm text-gray-600">
                Mostrando página <strong>{{ currentPage }}</strong> de <strong>{{ totalPages }}</strong>
              </span>
              <div class="flex gap-2">
                <button 
                  (click)="prevPage()" 
                  [disabled]="currentPage === 1"
                  class="px-4 py-2 border rounded hover:bg-white bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-bold text-gray-600">
                  Anterior
                </button>
                <button 
                  (click)="nextPage()" 
                  [disabled]="currentPage === totalPages"
                  class="px-4 py-2 border rounded hover:bg-white bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-bold text-gray-600">
                  Siguiente
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  `
})
export class AdminDashboardComponent implements OnInit {
  stats: any = { usuarios: 0, solicitudes_total: 0, solicitudes_activas: 0 };
  postulaciones: any[] = [];

  // Paginación
  currentPage = 1;
  pageSize = 5;

  constructor(
    private adminService: AdminService,
    private cd: ChangeDetectorRef // <--- Inyectamos para arreglar el bug de carga
  ) {}

  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    // 1. Cargar Stats
    this.adminService.getStats().subscribe({
      next: (data) => {
        this.stats = data;
        this.cd.detectChanges(); // Forzamos actualización visual
      },
      error: (err) => console.error("Error stats:", err)
    });
    
    // 2. Cargar Postulaciones
    this.adminService.getPostulacionesPendientes().subscribe({
      next: (data) => {
        this.postulaciones = data || [];
        this.cd.detectChanges(); // Forzamos actualización visual
      },
      error: (err) => console.error("Error postulaciones:", err)
    });
  }

  // --- LÓGICA DE PAGINACIÓN ---
  get paginatedPostulaciones() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    return this.postulaciones.slice(startIndex, endIndex);
  }

  get totalPages() {
    return Math.ceil(this.postulaciones.length / this.pageSize) || 1;
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  // Acciones de Aprobar/Rechazar
  resolver(id: number, decision: boolean) {
    const accion = decision ? "aprobar" : "rechazar";
    if (!confirm(`¿Estás seguro de ${accion} a este candidato?`)) return;

    this.adminService.resolverPostulacion(id, decision).subscribe({
      next: () => {
        alert(decision ? "¡Nuevo Asesor registrado!" : "Postulación rechazada.");
        this.cargarDatos(); // Recargar tabla
      },
      error: (err) => alert("Error al procesar la solicitud.")
    });
  }
}