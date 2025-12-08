import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // <--- Importamos ChangeDetectorRef
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { EstudianteService } from '../services/estudiante.service';

@Component({
  selector: 'app-editar-solicitud',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="max-w-3xl mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-8">Editar Asesoría</h1>
      
      <div *ngIf="cargandoDatos" class="text-center py-10 bg-blue-50 rounded border border-blue-100">
        <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p class="text-blue-600 font-bold">Buscando información de la solicitud...</p>
      </div>

      <div *ngIf="!cargandoDatos" class="bg-white rounded-lg shadow-lg p-8 transition-opacity duration-300">
        <form (ngSubmit)="onSubmit()" #form="ngForm">
          
          <div class="mb-6">
            <label class="block text-gray-700 font-bold mb-2">Materia</label>
            <select [(ngModel)]="modelo.materia" name="materia" class="w-full p-3 border rounded-lg bg-gray-50" required>
              <option *ngFor="let mat of materias" [value]="mat">{{ mat }}</option>
            </select>
          </div>

          <div class="mb-6">
            <label class="block text-gray-700 font-bold mb-2">Tema específico</label>
            <input type="text" [(ngModel)]="modelo.tema" name="tema" class="w-full p-3 border rounded-lg" required>
          </div>

          <div class="mb-6">
            <label class="block text-gray-700 font-bold mb-2">Fecha Límite</label>
            <input type="date" [(ngModel)]="fechaVisual" name="fecha" class="w-full p-3 border rounded-lg" required>
            <p class="text-xs text-gray-500 mt-1">La fecha anterior era: {{ modelo.fecha_limite | date:'shortDate' }}</p>
          </div>

          <div class="mb-6">
            <label class="block text-gray-700 font-bold mb-2">Link de referencia</label>
            <input type="url" [(ngModel)]="modelo.archivo_url" name="archivo_url" class="w-full p-3 border rounded-lg">
          </div>

          <div class="mb-6">
            <label class="block text-gray-700 font-bold mb-2">Descripción</label>
            <textarea [(ngModel)]="modelo.descripcion" name="descripcion" rows="4" class="w-full p-3 border rounded-lg" required></textarea>
          </div>

          <div class="flex justify-end gap-4 mt-8">
            <button type="button" (click)="cancelar()" class="px-6 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded">Cancelar</button>
            
            <button type="submit" [disabled]="guardando" class="bg-blue-600 text-white px-8 py-2 rounded-lg font-bold hover:bg-blue-700 transition flex items-center">
              <span *ngIf="guardando" class="mr-2">⏳</span>
              {{ guardando ? 'Guardando...' : 'Guardar Cambios' }}
            </button>
          </div>

        </form>
      </div>
    </div>
  `
})
export class EditarSolicitudComponent implements OnInit {
  materias = ['Matemáticas', 'Física', 'Química', 'Programación', 'Inglés', 'Contabilidad'];
  solicitudId: number = 0;
  
  cargandoDatos = true;
  guardando = false;
  
  modelo: any = {};
  fechaVisual = '';

  constructor(
    private estudianteService: EstudianteService,
    private router: Router,
    private route: ActivatedRoute,
    private cd: ChangeDetectorRef // <--- ¡LA CLAVE DEL ÉXITO!
  ) {}

  ngOnInit() {
    // 1. Obtener ID de la URL
    const idParam = this.route.snapshot.paramMap.get('id');
    this.solicitudId = Number(idParam);
    
    console.log("Editando Solicitud ID:", this.solicitudId); // Debug

    if (!this.solicitudId) {
      alert("ID inválido");
      this.cancelar();
      return;
    }

    // 2. Pedir datos
    this.estudianteService.getSolicitudPorId(this.solicitudId).subscribe({
      next: (data) => {
        console.log("Datos recibidos para editar:", data); // Debug

        if (!data) {
          alert("No se encontró la solicitud. Tal vez fue eliminada.");
          this.cancelar();
          return;
        }

        this.modelo = { ...data };
        
        // Extraer fecha (YYYY-MM-DD) para el input
        if (this.modelo.fecha_limite) {
          try {
            this.fechaVisual = this.modelo.fecha_limite.split('T')[0];
          } catch (e) {
            console.warn("Error parseando fecha:", e);
          }
        }
        
        this.cargandoDatos = false;
        this.cd.detectChanges(); // <--- FORZAMOS ACTUALIZACIÓN
      },
      error: (err) => {
        console.error("Error cargando:", err);
        alert("Ocurrió un error al cargar los datos.");
        this.cargandoDatos = false;
        this.cd.detectChanges();
        this.cancelar();
      }
    });
  }

  onSubmit() {
    this.guardando = true;
    
    // Reconstruir fecha ISO
    let fechaCompleta = this.modelo.fecha_limite;
    if (this.fechaVisual) {
       fechaCompleta = new Date(`${this.fechaVisual}T23:59:00`).toISOString();
    }
    
    const datosActualizados = {
      materia: this.modelo.materia,
      tema: this.modelo.tema,
      descripcion: this.modelo.descripcion,
      archivo_url: this.modelo.archivo_url,
      fecha_limite: fechaCompleta
    };

    this.estudianteService.editarSolicitud(this.solicitudId, datosActualizados).subscribe({
      next: () => {
        alert('¡Solicitud actualizada correctamente!');
        this.router.navigate(['/estudiante']);
      },
      error: (err) => {
        console.error(err);
        alert('Error al guardar cambios.');
        this.guardando = false;
        this.cd.detectChanges();
      }
    });
  }

  cancelar() {
    this.router.navigate(['/estudiante']);
  }
}