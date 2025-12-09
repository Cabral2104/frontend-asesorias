import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { EstudianteService } from '../services/estudiante.service';
import Swal from 'sweetalert2'; // <--- IMPORTAMOS LA LIBRERÍA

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
            
            <div class="flex-grow">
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

              <div *ngIf="sol.contacto_match" class="mt-4 mb-2 bg-indigo-50 border border-indigo-200 p-4 rounded-lg flex items-start gap-3 w-fit">
                <div class="text-2xl">🤝</div>
                <div>
                  <p class="font-bold text-indigo-900 text-sm">¡Asesor Asignado!</p>
                  <p class="text-xs text-indigo-700">Contacta a tu asesor aquí:</p>
                  <p class="text-md font-bold text-indigo-600 mt-1 select-all hover:text-indigo-800">
                    ✉️ {{ sol.contacto_match }}
                  </p>
                </div>
              </div>

            </div>
            
            <div class="flex flex-col gap-2 text-right ml-4 min-w-[120px]">
              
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

                <span *ngIf="of.estado === 'Aceptada' || of.estado === 'Finalizada'" class="bg-green-200 text-green-800 text-xs px-2 py-1 rounded font-bold">
                  Asesor Elegido ✅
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

  get paginatedSolicitudes() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    return this.solicitudes.slice(startIndex, endIndex);
  }

  get totalPages() {
    return Math.ceil(this.solicitudes.length / this.pageSize) || 1;
  }

  nextPage() { if (this.currentPage < this.totalPages) this.currentPage++; }
  prevPage() { if (this.currentPage > 1) this.currentPage--; }

  editar(sol: any) {
    this.router.navigate(['/estudiante/editar', sol.id]);
  }

  // --- MODIFICADO: CANCELAR CON SWEETALERT ---
  cancelar(id: number) {
    Swal.fire({
      title: '¿Eliminar solicitud?',
      text: "Esta acción no se puede deshacer.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.estudianteService.cancelarSolicitud(id).subscribe(() => {
          Swal.fire('Eliminada', 'Tu solicitud ha sido eliminada.', 'success');
          this.cargarDatos();
        });
      }
    });
  }

  // --- MODIFICADO: ACEPTAR OFERTA CON SWEETALERT ---
  aceptarOferta(solicitudId: number, ofertaId: number) {
    Swal.fire({
      title: '¿Aceptar presupuesto?',
      text: "Se notificará al asesor y la solicitud pasará a 'En Proceso'.",
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#10b981', // Verde
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Sí, aceptar oferta'
    }).then((result) => {
      if (result.isConfirmed) {
        this.estudianteService.aceptarOferta(solicitudId, ofertaId).subscribe({
          next: () => {
            Swal.fire('¡Oferta Aceptada!', 'Ahora puedes ver el contacto del asesor.', 'success');
            this.cargarDatos();
          },
          error: () => Swal.fire('Error', 'No se pudo aceptar la oferta', 'error')
        });
      }
    });
  }

  // --- MODIFICADO: FINALIZAR CON SWEETALERT ---
  finalizar(id: number) {
    Swal.fire({
      title: '¿Terminar Asesoría?',
      text: "Confirma que has recibido la ayuda y todo salió bien.",
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#8b5cf6', // Morado
      confirmButtonText: 'Sí, finalizar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.estudianteService.finalizarSolicitud(id).subscribe({
          next: () => {
            Swal.fire('¡Felicidades!', 'Ciclo de aprendizaje completado.', 'success');
            this.cargarDatos();
          },
          error: () => Swal.fire('Error', 'No se pudo finalizar', 'error')
        });
      }
    });
  }
}