import { Component } from '@angular/core';
import { experience } from '../../data/mock.data';

@Component({
  selector: 'app-experience',
  template: `
    <section id="experience" class="min-h-screen flex items-center justify-center px-6 py-20 bg-[#0a0a0a]">
      <div class="max-w-6xl w-full space-y-12">
        <div class="text-center space-y-4">
          <h2 class="text-4xl md:text-5xl font-bold text-white">Experiencia Profesional</h2>
          <div class="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
        </div>
        <div class="space-y-8">
          @for (exp of experiences; track exp.id) {
            <div class="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 md:p-8 border border-gray-800 hover:border-blue-500 transition-all duration-300 group">
              <div class="space-y-4">
                <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                  <div>
                    <h3 class="text-xl md:text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">{{exp.title}}</h3>
                    <div class="flex items-center gap-2 text-blue-400 font-semibold mt-1">
                      <span>{{exp.company}}</span>
                    </div>
                  </div>
                  <div class="flex flex-col gap-1 text-gray-400 text-sm">
                    <span>{{exp.period}}</span>
                    <span>{{exp.location}}</span>
                  </div>
                </div>
                <ul class="space-y-2 text-gray-300">
                  @for (resp of exp.responsibilities; track resp) {
                    <li class="flex items-start gap-3">
                      <span class="text-blue-500 mt-1.5">&#9656;</span>
                      <span class="flex-1">{{resp}}</span>
                    </li>
                  }
                </ul>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [``]
})
export class ExperienceComponent {
  experiences = experience;
}
