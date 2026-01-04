import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

export type BreadcrumbItem = {
  label: string;
  url?: string | any[]; // string o comandos de routerLink
};

@Component({
  selector: 'app-breadcrumbs',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './breadcrums.component.html',
  styleUrl: './breadcrums.component.scss'
})
export class BreadcrumsComponent {
  @Input({ required: true }) items: BreadcrumbItem[] = [];
  @Input() ariaLabel = 'Breadcrumb';
  @Input() showHome = false;              // opcional
  @Input() homeLabel = 'Inicio';          // opcional
  @Input() homeUrl: string | any[] = '/'; // opcional
}
