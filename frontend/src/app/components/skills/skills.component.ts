import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { skills } from '../../data/mock.data';

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  template: `
    <section id="skills" class="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-br from-[#171717] via-[#0a0a0a] to-[#171717]">
      <div class="max-w-6xl w-full space-y-12">
        <div class="text-center space-y-4">
          <h2 class="text-4xl md:text-5xl font-bold text-white">Habilidades Técnicas</h2>
          <div class="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
        </div>
        <div class="space-y-8">
          @for (category of categories; track category.name) {
            <div class="space-y-4">
              <div class="flex items-center gap-3">
                <h3 class="text-xl font-semibold text-white">{{category.label}}</h3>
              </div>
              <div class="flex flex-wrap gap-3">
                @for (skill of getSkillsByCategory(category.name); track skill.name) {
                  <div
                    class="px-4 py-2 rounded-lg border backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-lg font-mono text-sm"
                    [ngClass]="category.color">
                    {{skill.name}}
                  </div>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [``]
})
export class SkillsComponent {
  allSkills = skills;
  categories = [
    { name: 'frontend', label: 'Frontend', color: 'bg-gradient-to-r from-blue-500/20 to-blue-600/20 border-blue-500/30 text-blue-400' },
    { name: 'backend', label: 'Backend / Datos', color: 'bg-gradient-to-r from-green-500/20 to-green-600/20 border-green-500/30 text-green-400' },
    { name: 'ecommerce', label: 'E-commerce / CMS', color: 'bg-gradient-to-r from-orange-500/20 to-orange-600/20 border-orange-500/30 text-orange-400' },
    { name: 'tools', label: 'Herramientas', color: 'bg-gradient-to-r from-purple-500/20 to-purple-600/20 border-purple-500/30 text-purple-400' },
    { name: 'others', label: 'Otros', color: 'bg-gradient-to-r from-cyan-500/20 to-cyan-600/20 border-cyan-500/30 text-cyan-400' }
  ];

  getSkillsByCategory(category: string) {
    return this.allSkills.filter(skill => skill.category === category);
  }
}
