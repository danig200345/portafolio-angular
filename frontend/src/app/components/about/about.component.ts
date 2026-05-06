import { Component } from '@angular/core';
import { personalInfo } from '../../data/mock.data';

@Component({
  selector: 'app-about',
  template: `
    <section id="about" class="min-h-screen flex items-center justify-center px-6 py-20 bg-[#0a0a0a]">
      <div class="max-w-6xl w-full space-y-12">
        <div class="text-center space-y-4">
          <h2 class="text-4xl md:text-5xl font-bold text-white">Sobre Mí</h2>
          <div class="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
        </div>
        <div class="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 md:p-12 border border-gray-800 shadow-2xl">
          <p class="text-gray-300 text-lg leading-relaxed">{{bio}}</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          @for (item of highlights; track item.title) {
            <div class="bg-gray-900 rounded-xl p-6 border border-gray-800 hover:border-blue-500 transition-all duration-300 hover:scale-105 group">
              <div class="flex flex-col items-center text-center space-y-4">
                <div class="p-4 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 group-hover:from-blue-500/30 group-hover:to-cyan-500/30 transition-all duration-300">
                  <svg class="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" [attr.d]="item.icon"/>
                  </svg>
                </div>
                <div>
                  <h3 class="text-white font-semibold mb-2">{{item.title}}</h3>
                  <p class="text-gray-400 text-sm">{{item.description}}</p>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [``]
})
export class AboutComponent {
  bio = personalInfo.bio;
  highlights = [
    {
      icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
      title: 'Frontend Development',
      description: 'Vue, Nuxt, Angular, React'
    },
    {
      icon: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4',
      title: 'Backend Development',
      description: 'Node.js, APIs, Integraciones'
    },
    {
      icon: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z',
      title: 'E-commerce',
      description: 'Shopify, Personalización'
    },
    {
      icon: 'M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
      title: 'DevOps',
      description: 'Docker, Linux/VPS, Git'
    }
  ];
}
