import { Component, signal } from '@angular/core';
import { ProductFilterComponent } from "../components/product-filter/product-filter.component";
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-layout',
  standalone: true,
  imports: [ProductFilterComponent, CommonModule, RouterModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class ProductLayoutComponent {

  readonly filtersOpen = signal(false);

  toggleFilters() {
    this.filtersOpen.update(v => !v);
  }

  closeFilters() {
    this.filtersOpen.set(false);
  }

}
