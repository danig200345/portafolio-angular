import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { personalInfo } from '../../data/mock.data';

@Component({
  selector: 'app-contact',
  imports: [CommonModule],
  template: `
    <section id="contact" class="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-br from-[#171717] via-[#0a0a0a] to-[#171717]">
      <div class="max-w-4xl w-full space-y-12">
        <div class="text-center space-y-4">
          <h2 class="text-4xl md:text-5xl font-bold text-white">Contacto</h2>
          <div class="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
          <p class="text-gray-400 text-lg">¿Tienes un proyecto en mente? ¡Hablemos!</p>
        </div>
        <div class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <div class="p-8 space-y-8">
            <div class="text-center space-y-2">
              <h3 class="text-white text-2xl font-bold">Información de Contacto</h3>
              <p class="text-gray-400">Puedes contactarme a través de WhatsApp o cualquiera de estos medios</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="flex flex-col items-center text-center space-y-2 p-4 rounded-lg bg-gray-800/50 border border-gray-700">
                <svg class="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                <span class="text-gray-400 text-sm">Email</span>
                <a [href]="'mailto:' + info.email" class="text-white hover:text-blue-400 transition-colors break-all">{{info.email}}</a>
              </div>
              <div class="flex flex-col items-center text-center space-y-2 p-4 rounded-lg bg-gray-800/50 border border-gray-700">
                <svg class="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                <span class="text-gray-400 text-sm">Teléfono</span>
                <span class="text-white">{{info.phone}}</span>
              </div>
              <div class="flex flex-col items-center text-center space-y-2 p-4 rounded-lg bg-gray-800/50 border border-gray-700">
                <svg class="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span class="text-gray-400 text-sm">Ubicación</span>
                <span class="text-white">{{info.location}}</span>
              </div>
            </div>
            <div class="flex flex-col items-center space-y-4 pt-4">
              <p class="text-gray-300 text-center">La forma más rápida de contactarme es a través de WhatsApp</p>
              <a [href]="whatsappUrl" target="_blank" class="w-full md:w-auto">
                <button class="w-full md:w-auto bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-green-600/30 text-lg flex items-center justify-center gap-3">
                  <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                  Enviar mensaje por WhatsApp
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [``]
})
export class ContactComponent {
  info = personalInfo;
  
  get whatsappUrl() {
    const phone = this.info.phone.replace(/\s/g, '');
    return `https://wa.me/52${phone}`;
  }
}
