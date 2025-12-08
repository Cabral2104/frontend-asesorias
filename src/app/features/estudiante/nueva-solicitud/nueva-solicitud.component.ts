import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EstudianteService } from '../services/estudiante.service';

@Component({
  selector: 'app-nueva-solicitud',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="max-w-3xl mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-8">Solicitar Nueva Asesoría</h1>
      
      <div class="bg-white rounded-lg shadow-lg p-8">
        <form (ngSubmit)="onSubmit()" #form="ngForm">
          
          <div class="mb-6">
            <label class="block text-gray-700 font-bold mb-2">Materia</label>
            <select [(ngModel)]="modelo.materia" name="materia" class="w-full p-3 border rounded-lg bg-gray-50" required>
              <option value="" disabled selected>Selecciona una materia</option>
              <option *ngFor="let mat of materias" [value]="mat">{{ mat }}</option>
            </select>
          </div>

          <div class="mb-6">
            <label class="block text-gray-700 font-bold mb-2">Tema específico</label>
            <input type="text" [(ngModel)]="modelo.tema" name="tema" class="w-full p-3 border rounded-lg" required>
          </div>

          <div class="mb-6">
            <label class="block text-gray-700 font-bold mb-2">Fecha Límite</label>
            <input 
              type="date" 
              [(ngModel)]="modelo.fecha_limite" 
              name="fecha" 
              class="w-full p-3 border rounded-lg focus:outline-none focus:border-blue-500" 
              required>
            <p class="text-xs text-gray-500 mt-1">* Se establecerá a las 23:59 del día seleccionado.</p>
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
            <button type="button" (click)="cancelar()" class="px-6 py-2 text-gray-600 font-bold">Cancelar</button>
            <button type="submit" [disabled]="enviando || form.invalid" class="bg-blue-600 text-white px-8 py-2 rounded-lg font-bold hover:bg-blue-700">
              {{ enviando ? 'Enviando...' : 'Publicar Solicitud' }}
            </button>
          </div>

        </form>
      </div>
    </div>
  `
})
export class NuevaSolicitudComponent {
  // ... variables iguales
  materias = ['Matemáticas', 'Física', 'Química', 'Programación', 'Inglés', 'Contabilidad'];
  enviando = false;
  modelo = { materia: '', tema: '', descripcion: '', fecha_limite: '', archivo_url: '' };

  constructor(private estudianteService: EstudianteService, private router: Router) {}

  onSubmit() {
    this.enviando = true;

    // TRUCO: Agregamos la hora manualmente para cumplir con el formato ISO
    // Si el usuario elige "2025-12-31", enviamos "2025-12-31T23:59:00"
    const fechaCompleta = new Date(`${this.modelo.fecha_limite}T23:59:00`).toISOString();

    const datos = {
      ...this.modelo,
      fecha_limite: fechaCompleta
    };

    this.estudianteService.crearSolicitud(datos).subscribe({
      next: () => {
        alert('¡Solicitud creada exitosamente!');
        this.router.navigate(['/estudiante']);
      },
      error: (err) => {
        console.error(err);
        alert('Error al enviar.');
        this.enviando = false;
      }
    });
  }

  cancelar() { this.router.navigate(['/estudiante']); }
}