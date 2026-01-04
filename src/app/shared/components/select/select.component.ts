import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, HostListener } from '@angular/core';

export interface SelectOption {
  label: string;
  value: string | number;
}

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './select.component.html',
  styleUrl: './select.component.scss'
})
export class SelectComponent {
/** Lista de opciones recibida desde el padre */
  @Input({ required: true }) options: SelectOption[] = [];

  /** Valor seleccionado inicial */
  @Input() selected: SelectOption | null = null;

  @Input() placeholder: string = '';

  /** Emite el valor cuando cambia la selección */
  @Output() changed = new EventEmitter<SelectOption>();

  open = false;

  toggle(event: MouseEvent) {
    event.stopPropagation();
    this.open = !this.open;
  }

  select(option: SelectOption, event: MouseEvent) {
    event.stopPropagation();
    this.selected = option;
    this.changed.emit(option);
    this.open = false;
  }

  @HostListener('document:click')
  closeOnOutsideClick() {
    this.open = false;
  }
}
