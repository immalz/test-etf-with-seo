import { CommonModule, isPlatformBrowser } from '@angular/common';
import { afterNextRender, Component, HostListener, inject, PLATFORM_ID, signal } from '@angular/core';
import { SearchBarComponent } from '../search-bar/search-bar.component';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from "@angular/router";
import { CartStore } from '../../../features/products/store/cart.store';
import { filter } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, SearchBarComponent, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

  router = inject(Router);
  cart = inject(CartStore)
  isBlog = false;
  openMenu = signal<string | null>(null);
  isTouch = signal(false);
  private closeTimer: any = null;

  menu = [
    { 
      label: 'Inicio',
      route: '/',
      children: []
    },
    {
      label: 'Productos',
      route: '/productos/categoria/todos',
      children: [
        { label: 'Todos', route: '/productos/categoria/todos' },
        { label: 'Impresión 3D', route: '/productos/categoria/impresion-3d' },
        { label: 'Pintura y modelismo', route: '/productos/categoria/pintura-y-modelismo' },
        { label: 'Repuesto y Accesorios', route: '/productos/categoria/repuestos-y-accesorios' },
      ]
    },
    {
      label: 'Servicios',
      route: '/servicios',
      children: []
    },
    {
      label: 'Cotizador',
      route: '/cotizador-impresion-3d',
      children: []
    },
    {
      label: 'Blog',
      route: '/blog',
      children: []
    },
  ];

  constructor() {
    afterNextRender(() => {
      this.isTouch.set(window.matchMedia('(hover: none)').matches);
    });

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd)
      )
      .subscribe(event => {
        this.openMenu.set(null);
        this.isBlog = event.urlAfterRedirects.startsWith('/blog');
      });
  }

  open(label: string) {
    this.openMenu.set(label);
  }

  goToCart() {
    this.router.navigate(['/checkout/carrito']);
  }

  toggle(label: string) {
    this.openMenu.set(this.openMenu() === label ? null : label);
  }

  onMenuClick(event: Event, item: any) {
    if (item.children.length) {
      event.preventDefault();      // 🔑 siempre
      this.toggle(item.label);     // abre/cierra
    } else {
      this.close();                // navegación normal
    }
  }

  onDropdownClick(event: Event, item: any) {
    event.preventDefault();
    this.toggle(item.label);
  }

  scheduleClose(delay = 150) {
    this.cancelClose();
    this.closeTimer = setTimeout(() => this.close(), delay);
  }

  cancelClose() {
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
  }

  close() {
    this.cancelClose();
    this.openMenu.set(null);
  }

  // click fuera → cerrar
  @HostListener('document:click', ['$event'])
  onDocClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.header__menu')) {
      this.close();
    }
  }
}
