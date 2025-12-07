import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="bg-gray-800 text-white py-8 mt-auto">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row justify-between items-center">
          <div class="mb-4 md:mb-0">
            <h3 class="text-xl font-bold">Lumina Asesorías</h3>
            <p class="text-gray-400 text-sm mt-1">Conectando estudiantes con expertos.</p>
          </div>
          <div class="flex space-x-6">
            <a href="#" class="text-gray-400 hover:text-white transition">Sobre Nosotros</a>
            <a href="#" class="text-gray-400 hover:text-white transition">Privacidad</a>
            <a href="#" class="text-gray-400 hover:text-white transition">Contacto</a>
          </div>
        </div>
        <div class="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          &copy; 2025 Lumina Inc. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}