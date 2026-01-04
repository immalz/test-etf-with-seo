import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CheckboxComponent } from '../../../../shared/components/checkbox/checkbox.component';
import { PriceRangeComponent } from "../../../../shared/components/price-range/price-range.component";
import { SelectComponent } from "../../../../shared/components/select/select.component";

interface FilterSection {
  title: string;
  options: string[];
}

@Component({
  selector: 'app-product-filter',
  standalone: true,
  imports: [CommonModule, CheckboxComponent, PriceRangeComponent, SelectComponent],
  templateUrl: './product-filter.component.html',
  styleUrl: './product-filter.component.scss'
})
export class ProductFilterComponent {
  @Input() filters: FilterSection[] = [];
  @Output() selectFilter = new EventEmitter<any>();

  sortOptions = [
    { label: 'Relevancia', value: 'relevance' },
    { label: 'Precio: menor a mayor', value: 'price_asc' },
    { label: 'Precio: mayor a menor', value: 'price_desc' },
    { label: 'Nuevos primero', value: 'newest' },
  ];
  
  selectedOption = this.sortOptions[0];
  
  onSortChange(option: any) {
    const payload = {
      sort: option.value,
      page: 1
    }

    this.selectFilter.emit(payload);
  }
}
