import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-header',
  template: `
    <header [class]="headerClass">
      <nav class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button (click)="scrollTo('home')" class="text-white font-bold text-xl md:text-2xl hover:text-blue-500 transition-colors font-mono">
          &lt;DG /&gt;
        </button>
        <div class="hidden md:flex items-center gap-8">
          @for (item of navItems; track item.id) {
            <button (click)="scrollTo(item.id)" class="text-gray-300 hover:text-white transition-colors relative group">
              {{item.label}}
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300"></span>
            </button>
          }
        </div>
      </nav>
    </header>
  `,
  styles: [``]
})
export class HeaderComponent {
  isScrolled = false;
  navItems = [
    { id: 'home', label: 'Inicio' },
    { id: 'about', label: 'Sobre Mí' },
    { id: 'experience', label: 'Experiencia' },
    { id: 'skills', label: 'Habilidades' },
    { id: 'projects', label: 'Proyectos' },
    { id: 'contact', label: 'Contacto' }
  ];

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  get headerClass() {
    return `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      this.isScrolled
        ? 'bg-black/90 backdrop-blur-md shadow-lg border-b border-gray-900'
        : 'bg-transparent'
    }`;
  }

  scrollTo(sectionId: string) {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  }
}
