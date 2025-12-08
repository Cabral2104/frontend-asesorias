import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          Domina tus materias con <span class="text-yellow-300">Asesorías Expertas</span>
        </h1>
        <p class="text-xl md:text-2xl mb-10 max-w-2xl text-blue-100">
          Encuentra al tutor perfecto para resolver tus dudas, proyectos o preparar tus exámenes. Rápido, seguro y a tu medida.
        </p>
        
        <div class="flex gap-4 flex-col sm:flex-row">
          
          <a routerLink="/estudiante/nueva" class="bg-white text-blue-600 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-100 transition transform hover:scale-105 cursor-pointer">
            Solicitar Asesoría
          </a>
          
          <a routerLink="/estudiante/postulacion" class="border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-blue-600 transition cursor-pointer">
            Quiero ser Asesor
          </a>

        </div>
      </div>
    </section>

    <section class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="text-3xl font-bold text-center text-gray-800 mb-12">¿Cómo funciona?</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-white p-6 rounded-xl shadow-md text-center">
            <div class="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">1</div>
            <h3 class="text-xl font-bold mb-2">Publica tu Solicitud</h3>
            <p class="text-gray-600">Describe qué necesitas, la materia y tu fecha límite.</p>
          </div>
          <div class="bg-white p-6 rounded-xl shadow-md text-center">
            <div class="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">2</div>
            <h3 class="text-xl font-bold mb-2">Recibe Ofertas</h3>
            <p class="text-gray-600">Asesores calificados verán tu solicitud y te enviarán propuestas.</p>
          </div>
          <div class="bg-white p-6 rounded-xl shadow-md text-center">
            <div class="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">3</div>
            <h3 class="text-xl font-bold mb-2">Aprende y Aprueba</h3>
            <p class="text-gray-600">Elige al mejor asesor y comienza tu sesión de aprendizaje.</p>
          </div>
        </div>
      </div>
    </section>
  `
})
export class HomeComponent {}