import { CommonModule } from '@angular/common';
import {
  Component, ElementRef, HostListener, inject, Input, Signal, signal
} from '@angular/core';
import { RouterModule } from '@angular/router';

export type MenuItem = {
  label: string;
  icon?: string;          // opcional
  route?: any[];          // ej: ['/productos', 'categoria', 'todos']
  queryParams?: Record<string, any>;
  children?: MenuItem[];  // submenú
  disabled?: boolean;
};

@Component({
  selector: 'app-dropdown-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dropdown-menu.component.html',
  styleUrl: './dropdown-menu.component.scss'
})
export class DropdownMenuComponent {
  @Input({ required: true }) label!: string;
  @Input({ required: true }) items: MenuItem[] = [];
  @Input() align: 'left' | 'right' = 'left';

  readonly open = signal(false);
  readonly activeIndex = signal<number | null>(null);

  private readonly host = inject(ElementRef<HTMLElement>);

  toggle() {
    this.open.update(v => !v);
    if (!this.open()) this.activeIndex.set(null);
  }

  close() {
    this.open.set(false);
    this.activeIndex.set(null);
  }

  setActive(i: number | null) {
    this.activeIndex.set(i);
  }

  /** Evita el bug del "último item": solo cerrar si realmente saliste del dropdown */
  onItemLeave(ev: PointerEvent) {
    const next = ev.relatedTarget as Node | null;
    if (next && this.host.nativeElement.contains(next)) return; // sigue dentro
    this.activeIndex.set(null);
  }

  /** Cierra cuando sales completamente del panel */
  onPanelLeave(ev: PointerEvent) {
    const next = ev.relatedTarget as Node | null;
    if (next && this.host.nativeElement.contains(next)) return;
    this.close();
  }

  @HostListener('document:mousedown', ['$event'])
  onDocMouseDown(ev: MouseEvent) {
    if (!this.open()) return;
    const target = ev.target as Node;
    if (!this.host.nativeElement.contains(target)) this.close();
  }

  @HostListener('document:keydown.escape')
  onEsc() {
    this.close();
  }
}
