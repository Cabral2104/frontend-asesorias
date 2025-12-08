import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EstudianteService } from '../services/estudiante.service';

@Component({
  selector: 'app-postulacion-asesor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="max-w-3xl mx-auto px-4 py-8">
      
      <div class="text-center mb-10">
        <h1 class="text-3xl font-bold text-gray-900">Únete como Asesor</h1>
        <p class="text-gray-600 mt-2">Comparte tu conocimiento y genera ingresos extra. El administrador revisará tu perfil.</p>
      </div>
      
      <div class="bg-white rounded-lg shadow-lg p-8 border-t-4 border-indigo-600">
        <form (ngSubmit)="onSubmit()" #form="ngForm">
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label class="block text-gray-700 font-bold mb-2">Nivel de Estudios</label>
              <select [(ngModel)]="modelo.nivel_estudios" name="nivel" class="w-full p-3 border rounded-lg bg-gray-50" required>
                <option value="" disabled selected>Selecciona...</option>
                <option value="Tecnico">Técnico</option>
                <option value="Licenciatura">Licenciatura / Ingeniería</option>
                <option value="Maestria">Maestría</option>
                <option value="Doctorado">Doctorado</option>
              </select>
            </div>

            <div>
              <label class="block text-gray-700 font-bold mb-2">Institución / Universidad</label>
              <input type="text" [(ngModel)]="modelo.institucion" name="institucion" placeholder="Ej: ITS de Monclova" class="w-full p-3 border rounded-lg" required>
            </div>
          </div>

          <div class="mb-6">
            <label class="block text-gray-700 font-bold mb-2">Tu Especialidad Principal</label>
            <input type="text" [(ngModel)]="modelo.especialidad" name="especialidad" placeholder="Ej: Programación Backend, Cálculo Avanzado..." class="w-full p-3 border rounded-lg" required>
          </div>

          <div class="mb-6">
            <label class="block text-gray-700 font-bold mb-2">Experiencia / Presentación</label>
            <textarea [(ngModel)]="modelo.experiencia" name="experiencia" rows="4" placeholder="Cuéntanos por qué eres bueno enseñando esto..." class="w-full p-3 border rounded-lg" required></textarea>
          </div>

          <div class="mb-6">
            <label class="block text-gray-700 font-bold mb-2">Link a CV o Portafolio (Drive/LinkedIn)</label>
            <input type="url" [(ngModel)]="modelo.documento_url" name="url" placeholder="https://..." class="w-full p-3 border rounded-lg" required>
            <p class="text-xs text-gray-500 mt-1">Necesario para validar tu identidad.</p>
          </div>

          <div class="flex justify-end gap-4 mt-8">
            <button type="button" (click)="cancelar()" class="px-6 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded">Cancelar</button>
            <button type="submit" [disabled]="enviando || form.invalid" class="bg-indigo-600 text-white px-8 py-2 rounded-lg font-bold hover:bg-indigo-700 transition flex items-center">
              <span *ngIf="enviando" class="mr-2">⏳</span>
              {{ enviando ? 'Enviando...' : 'Enviar Solicitud' }}
            </button>
          </div>

        </form>
      </div>
    </div>
  `
})
export class PostulacionAsesorComponent {
  modelo = {
    nivel_estudios: '',
    institucion: '',
    especialidad: '',
    experiencia: '',
    documento_url: ''
  };
  enviando = false;

  constructor(private estudianteService: EstudianteService, private router: Router) {}

  onSubmit() {
    this.enviando = true;
    this.estudianteService.solicitarSerAsesor(this.modelo).subscribe({
      next: () => {
        alert('¡Solicitud enviada con éxito! Un administrador revisará tu perfil pronto.');
        this.router.navigate(['/estudiante']);
      },
      error: (err) => {
        console.error(err);
        if (err.status === 400) {
          alert("Ya tienes una solicitud pendiente o ya eres asesor.");
        } else {
          alert("Error al enviar la solicitud.");
        }
        this.enviando = false;
      }
    });
  }

  cancelar() {
    this.router.navigate(['/estudiante']);
  }
}