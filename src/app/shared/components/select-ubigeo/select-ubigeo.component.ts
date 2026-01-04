import { CommonModule } from '@angular/common';
import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';

export interface SelectOption {
  label: string;
  value: string | number;
}

export type UbigeoLevel = 'departamento' | 'provincia' | 'distrito';

export interface UbigeoSelectChange {
  level: UbigeoLevel;
  option: SelectOption;
}

@Component({
  selector: 'app-select-ubigeo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './select-ubigeo.component.html',
  styleUrl: './select-ubigeo.component.scss',
})
export class SelectUbigeoComponent {
  @Input({ required: true }) options: SelectOption[] = [];
  @Input() selected: SelectOption | null = null;

  @Input() placeholder = 'Selecciona una opción';
  @Input({ required: true }) level!: UbigeoLevel;

  @Input() disabled = false;
  @Input() disabledPlaceholder = '';

  // ✅ controlado por el padre
  @Input() isOpen = false;
  @Output() openChange = new EventEmitter<boolean>();

  @Output() changed = new EventEmitter<UbigeoSelectChange>();

  get effectivePlaceholder(): string {
    if (this.disabled && this.disabledPlaceholder) return this.disabledPlaceholder;
    return this.placeholder;
  }

  toggle(event: MouseEvent) {
    event.stopPropagation();
    if (this.disabled) return;
    this.openChange.emit(!this.isOpen);
  }

  select(option: SelectOption, event: MouseEvent) {
    event.stopPropagation();
    this.changed.emit({ level: this.level, option });
    this.openChange.emit(false); // ✅ cerrar al elegir
  }

  @HostListener('document:click')
  closeOnOutsideClick() {
    if (this.isOpen) this.openChange.emit(false);
  }
}
