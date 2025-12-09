import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AsesorService } from '../services/asesor.service';
import Swal from 'sweetalert2'; // <--- IMPORTAR

@Component({
  selector: 'app-asesor-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-8">
      
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Panel del Asesor</h1>
        <div class="flex space-x-2 bg-gray-200 p-1 rounded-lg">
          <button (click)="tab = 'mercado'" [class]="tab === 'mercado' ? 'bg-white shadow text-blue-600' : 'text-gray-600'" class="px-4 py-2 rounded-md font-bold transition">
            🔍 Oportunidades
          </button>
          <button (click)="tab = 'mis-ofertas'" [class]="tab === 'mis-ofertas' ? 'bg-white shadow text-blue-600' : 'text-gray-600'" class="px-4 py-2 rounded-md font-bold transition">
            📂 Mis Ofertas
          </button>
        </div>
      </div>

      <div *ngIf="tab === 'mercado'">
        <div *ngIf="mercado.length === 0" class="text-center py-12 bg-white rounded shadow">
          <p class="text-4xl mb-2">😴</p>
          <p class="text-gray-500">No hay solicitudes abiertas en este momento.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div *ngFor="let sol of paginatedMercado" class="bg-white p-6 rounded-lg shadow hover:shadow-lg transition border border-gray-100 flex flex-col">
            <div class="flex-grow">
              <span class="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded">{{ sol.materia }}</span>
              <h3 class="mt-2 text-xl font-bold text-gray-800">{{ sol.tema }}</h3>
              <p class="text-gray-600 text-sm mt-2 line-clamp-3">{{ sol.descripcion }}</p>
              <p class="text-xs text-gray-400 mt-4">Fecha límite: {{ sol.fecha_limite | date:'shortDate' }}</p>
            </div>
            
            <div class="mt-6 pt-4 border-t">
              <button (click)="abrirModalOferta(sol)" class="w-full bg-blue-600 text-white font-bold py-2 rounded hover:bg-blue-700 transition">
                Enviar Propuesta
              </button>
            </div>
          </div>
        </div>

        <div *ngIf="mercado.length > pageSize" class="flex justify-between items-center mt-8 bg-white p-4 rounded shadow-sm border">
          <span class="text-sm text-gray-600">Página {{ pageMercado }} de {{ totalPagesMercado }}</span>
          <div class="flex gap-2">
            <button (click)="prevPageMercado()" [disabled]="pageMercado === 1" class="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50 font-bold text-gray-600">Anterior</button>
            <button (click)="nextPageMercado()" [disabled]="pageMercado === totalPagesMercado" class="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50 font-bold text-gray-600">Siguiente</button>
          </div>
        </div>
      </div>

      <div *ngIf="tab === 'mis-ofertas'">
        <div *ngIf="misOfertas.length === 0" class="text-center py-12 bg-white rounded shadow">
          <p class="text-gray-500">Aún no has enviado ninguna oferta.</p>
        </div>

        <div class="bg-white rounded-lg shadow overflow-hidden" *ngIf="misOfertas.length > 0">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Solicitud ID</th>
                <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Mi Precio</th>
                <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Mensaje</th>
                <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Estado</th>
                <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Contacto Cliente</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr *ngFor="let of of paginatedOfertas">
                <td class="px-6 py-4 text-sm text-gray-900">#{{ of.solicitud_id }}</td>
                <td class="px-6 py-4 text-sm font-bold text-green-600">\${{ of.precio }}</td>
                <td class="px-6 py-4 text-sm text-gray-500 truncate max-w-xs">{{ of.mensaje }}</td>
                <td class="px-6 py-4">
                  <span class="px-2 py-1 text-xs font-bold rounded-full"
                    [ngClass]="{
                      'bg-yellow-100 text-yellow-800': of.estado === 'Pendiente',
                      'bg-green-100 text-green-800': of.estado === 'Aceptada',
                      'bg-gray-200 text-gray-700': of.estado === 'Finalizada',
                      'bg-red-100 text-red-800': of.estado === 'Rechazada'
                    }">
                    {{ of.estado }}
                  </span>
                </td>
                <td class="px-6 py-4 text-sm">
                  <div *ngIf="of.contacto_match" class="flex flex-col">
                    <span class="text-xs text-gray-500">Email:</span>
                    <a [href]="'mailto:' + of.contacto_match" class="text-blue-600 font-bold hover:underline select-all">
                      {{ of.contacto_match }}
                    </a>
                  </div>
                  <span *ngIf="!of.contacto_match" class="text-gray-400 text-xs">-</span>
                </td>
              </tr>
            </tbody>
          </table>

          <div *ngIf="misOfertas.length > pageSize" class="flex justify-between items-center bg-gray-50 px-6 py-3 border-t border-gray-200">
            <span class="text-sm text-gray-600">Página {{ pageOfertas }} de {{ totalPagesOfertas }}</span>
            <div class="flex gap-2">
              <button (click)="prevPageOfertas()" [disabled]="pageOfertas === 1" class="px-3 py-1 border rounded bg-white hover:bg-gray-100 disabled:opacity-50 font-bold text-gray-600">Anterior</button>
              <button (click)="nextPageOfertas()" [disabled]="pageOfertas === totalPagesOfertas" class="px-3 py-1 border rounded bg-white hover:bg-gray-100 disabled:opacity-50 font-bold text-gray-600">Siguiente</button>
            </div>
          </div>
        </div>
      </div>

    </div>

    <div *ngIf="modalAbierto" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white p-6 rounded-lg shadow-xl w-96">
        <h2 class="text-xl font-bold mb-4">Enviar Propuesta</h2>
        <p class="text-sm text-gray-600 mb-4">Para: <span class="font-bold">{{ solicitudSeleccionada?.tema }}</span></p>
        
        <div class="mb-4">
          <label class="block text-sm font-bold mb-1">Tu Precio ($)</label>
          <input type="number" [(ngModel)]="nuevaOferta.precio" class="w-full p-2 border rounded" placeholder="Ej: 200">
        </div>
        
        <div class="mb-6">
          <label class="block text-sm font-bold mb-1">Mensaje para el estudiante</label>
          <textarea [(ngModel)]="nuevaOferta.mensaje" rows="3" class="w-full p-2 border rounded" placeholder="Hola, soy experto en este tema..."></textarea>
        </div>

        <div class="flex justify-end gap-2">
          <button (click)="modalAbierto = false" class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancelar</button>
          <button (click)="enviarOferta()" class="px-4 py-2 bg-green-600 text-white font-bold rounded hover:bg-green-700">Enviar</button>
        </div>
      </div>
    </div>
  `
})
export class AsesorDashboardComponent implements OnInit {
  tab = 'mercado'; 
  mercado: any[] = [];
  misOfertas: any[] = [];
  
  modalAbierto = false;
  solicitudSeleccionada: any = null;
  nuevaOferta = { precio: 0, mensaje: '' };

  pageSize = 6; 
  pageMercado = 1;
  pageOfertas = 1;

  constructor(private asesorService: AsesorService, private cd: ChangeDetectorRef) {}

  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    this.asesorService.getMercado().subscribe(data => {
      this.mercado = data || [];
      this.cd.detectChanges();
    });

    this.asesorService.misOfertas().subscribe(data => {
      this.misOfertas = data || [];
      this.cd.detectChanges();
    });
  }

  // Paginación
  get paginatedMercado() {
    const start = (this.pageMercado - 1) * this.pageSize;
    return this.mercado.slice(start, start + this.pageSize);
  }
  get totalPagesMercado() { return Math.ceil(this.mercado.length / this.pageSize) || 1; }
  nextPageMercado() { if(this.pageMercado < this.totalPagesMercado) this.pageMercado++; }
  prevPageMercado() { if(this.pageMercado > 1) this.pageMercado--; }

  get paginatedOfertas() {
    const start = (this.pageOfertas - 1) * this.pageSize;
    return this.misOfertas.slice(start, start + this.pageSize);
  }
  get totalPagesOfertas() { return Math.ceil(this.misOfertas.length / this.pageSize) || 1; }
  nextPageOfertas() { if(this.pageOfertas < this.totalPagesOfertas) this.pageOfertas++; }
  prevPageOfertas() { if(this.pageOfertas > 1) this.pageOfertas--; }

  // Modal
  abrirModalOferta(solicitud: any) {
    this.solicitudSeleccionada = solicitud;
    this.nuevaOferta = { precio: 0, mensaje: '' }; 
    this.modalAbierto = true;
  }

  // --- MODIFICADO: SWEETALERT AL ENVIAR ---
  enviarOferta() {
    if (this.nuevaOferta.precio <= 0 || !this.nuevaOferta.mensaje) {
      Swal.fire('Campos incompletos', 'Por favor ingresa un precio y un mensaje', 'warning');
      return;
    }

    const datos = {
      solicitud_id: this.solicitudSeleccionada.id,
      precio: this.nuevaOferta.precio,
      mensaje: this.nuevaOferta.mensaje
    };

    this.asesorService.enviarOferta(datos).subscribe({
      next: () => {
        Swal.fire({
          title: '¡Oferta Enviada!',
          text: 'El estudiante recibirá tu propuesta.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.modalAbierto = false;
        this.cargarDatos(); 
      },
      error: (err) => {
        console.error(err);
        Swal.fire('Error', err.error.detail || "Error al enviar la oferta", 'error');
      }
    });
  }
}