import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { EstudianteService } from '../services/estudiante.service';

@Component({
  selector: 'app-estudiante-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-8">
      
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Mis solicitudes de Asesorias</h1>
        <a routerLink="/estudiante/nueva" class="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition font-bold">
          + Nueva Solicitud
        </a>
      </div>

      <div *ngIf="loading" class="text-center py-10 bg-gray-50 rounded">
        <p class="font-bold text-blue-600">Cargando datos...</p>
      </div>

      <div *ngIf="!loading">
        
        <div *ngIf="solicitudes.length === 0" class="text-center py-10 bg-white rounded shadow border border-gray-200">
          <p class="text-4xl mb-2">📂</p>
          <p class="text-xl text-gray-600">No tienes solicitudes activas.</p>
        </div>

        <div *ngFor="let sol of paginatedSolicitudes" class="bg-white p-6 rounded-lg shadow-sm mb-4 border border-gray-200 hover:shadow-md transition">
          <div class="flex justify-between items-start">
            
            <div>
              <div class="flex items-center gap-2 mb-1">
                <span class="inline-block px-2 py-1 text-xs font-bold rounded uppercase"
                  [ngClass]="{
                    'bg-green-100 text-green-800': sol.estado === 'Abierta',
                    'bg-yellow-100 text-yellow-800': sol.estado === 'EnProceso',
                    'bg-gray-100 text-gray-600': sol.estado === 'Finalizada',
                    'bg-red-100 text-red-800': sol.estado === 'Cancelada'
                  }">
                  {{ sol.estado }}
                </span>
                <span class="text-xs text-gray-400 font-mono">{{ sol.fecha_limite | date:'shortDate' }}</span>
              </div>
              
              <h3 class="font-bold text-xl text-gray-800">{{ sol.materia }}</h3>
              <p class="text-blue-600 font-medium">{{ sol.tema }}</p>
              <p class="text-gray-600 text-sm mt-2 max-w-2xl">{{ sol.descripcion }}</p>
              
              <a *ngIf="sol.archivo_url" [href]="sol.archivo_url" target="_blank" class="text-xs text-blue-500 underline mt-2 inline-block">
                Ver archivo adjunto 📎
              </a>
            </div>
            
            <div class="flex flex-col gap-2 text-right">
              
              <button *ngIf="sol.estado === 'EnProceso'" 
                      (click)="finalizar(sol.id)" 
                      class="px-3 py-1 border border-purple-200 text-purple-600 rounded hover:bg-purple-50 text-sm font-semibold transition flex items-center justify-center gap-1 mb-1">
                <span>🏁</span> Finalizar
              </button>

              <button *ngIf="sol.estado === 'Abierta'" 
                      (click)="editar(sol)" 
                      class="px-3 py-1 border border-blue-200 text-blue-600 rounded hover:bg-blue-50 text-sm font-semibold transition flex items-center justify-center gap-1">
                <span>✏️</span> Editar
              </button>

              <button *ngIf="sol.estado === 'Abierta'" 
                      (click)="cancelar(sol.id)" 
                      class="px-3 py-1 border border-red-200 text-red-600 rounded hover:bg-red-50 text-sm font-semibold transition flex items-center justify-center gap-1">
                <span>🗑</span> Eliminar
              </button>

            </div>
          </div>

          <div class="mt-4 pt-4 border-t border-gray-100" *ngIf="sol.ofertas && sol.ofertas.length > 0">
            <p class="text-sm font-bold text-gray-700 mb-2">Ofertas recibidas ({{ sol.ofertas.length }}):</p>
            
            <div *ngFor="let of of sol.ofertas" class="flex justify-between items-center bg-blue-50 p-3 rounded mb-2 border border-blue-100">
              <div>
                <span class="font-bold text-gray-800 text-sm">{{ of.nombre_asesor }}</span>
                <span class="text-gray-600 text-sm italic"> - "{{ of.mensaje }}"</span>
              </div>
              
              <div class="flex items-center gap-3">
                <span class="font-bold text-green-700">\${{ of.precio }}</span>
                
                <button *ngIf="sol.estado === 'Abierta'"
                  (click)="aceptarOferta(sol.id, of.id)"
                  class="bg-green-600 text-white text-xs px-3 py-1 rounded hover:bg-green-700 font-bold shadow-sm transition transform hover:scale-105">
                  Aceptar
                </button>

                <span *ngIf="of.estado === 'Aceptada'" class="bg-green-200 text-green-800 text-xs px-2 py-1 rounded font-bold">
                  Aceptada ✅
                </span>

              </div>
            </div>
          </div>
          
          <div class="mt-4 pt-4 border-t border-gray-100 text-xs text-gray-400 italic" *ngIf="!sol.ofertas || sol.ofertas.length === 0">
            Aún no has recibido ofertas para esta solicitud.
          </div>

        </div>

        <div *ngIf="solicitudes.length > pageSize" class="flex justify-between items-center mt-6 bg-gray-50 p-4 rounded border border-gray-200">
          <span class="text-sm text-gray-600">
            Página <strong>{{ currentPage }}</strong> de <strong>{{ totalPages }}</strong>
            (Total: {{ solicitudes.length }})
          </span>
          <div class="flex gap-2">
            <button 
              (click)="prevPage()" 
              [disabled]="currentPage === 1"
              class="px-4 py-2 bg-white border rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-bold text-gray-700">
              Anterior
            </button>
            <button 
              (click)="nextPage()" 
              [disabled]="currentPage === totalPages"
              class="px-4 py-2 bg-white border rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-bold text-gray-700">
              Siguiente
            </button>
          </div>
        </div>

      </div>
    </div>
  `
})
export class EstudianteDashboardComponent implements OnInit {
  solicitudes: any[] = [];
  loading = true;

  // Variables de Paginación
  currentPage = 1;
  pageSize = 5;

  constructor(
    private estudianteService: EstudianteService,
    private cd: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    this.loading = true;
    this.estudianteService.misSolicitudes().subscribe({
      next: (data) => {
        this.solicitudes = data || [];
        this.loading = false;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        this.cd.detectChanges();
      }
    });
  }

  // --- LÓGICA DE PAGINACIÓN ---
  get paginatedSolicitudes() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    return this.solicitudes.slice(startIndex, endIndex);
  }

  get totalPages() {
    return Math.ceil(this.solicitudes.length / this.pageSize) || 1;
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

  editar(sol: any) {
    this.router.navigate(['/estudiante/editar', sol.id]);
  }

  cancelar(id: number) {
    if(!confirm("¿Estás seguro de eliminar esta solicitud?")) return;
    this.estudianteService.cancelarSolicitud(id).subscribe(() => {
      this.cargarDatos();
    });
  }

  aceptarOferta(solicitudId: number, ofertaId: number) {
    if (!confirm('¿Estás seguro de aceptar esta oferta? La solicitud pasará a "En Proceso" y se rechazarán las demás propuestas.')) {
      return;
    }

    this.estudianteService.aceptarOferta(solicitudId, ofertaId).subscribe({
      next: () => {
        alert('¡Excelente! Has aceptado al asesor. Ponte en contacto con él.');
        this.cargarDatos(); // Recargamos para ver el cambio de estado
      },
      error: (err) => {
        console.error(err);
        alert('Ocurrió un error al aceptar la oferta.');
      }
    });
  }

  // --- NUEVA FUNCIÓN: FINALIZAR ---
  finalizar(id: number) {
    if (!confirm('¿Confirmas que la asesoría ha concluido satisfactoriamente?')) return;

    this.estudianteService.finalizarSolicitud(id).subscribe({
      next: () => {
        alert('¡Asesoría Finalizada! Gracias por usar Lumina.');
        this.cargarDatos(); // Recargar para ver el cambio a gris
      },
      error: (err) => alert('Error al finalizar.')
    });
  }
}