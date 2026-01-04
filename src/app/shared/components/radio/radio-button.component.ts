import { CurrencyPipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-radio-button',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './radio-button.component.html',
  styleUrl: './radio-button.component.scss'
})
export class RadioButtonComponent {
  @Input({ required: true }) data!: any;
  @Input() extra = 0;
  // para que el padre pueda controlar el grupo y estado
  @Input() name = 'shippingMethod';
  @Input() checked = false;
  @Input() disabled = false;

  @Output() select = new EventEmitter<any>();

  onChange() {
    this.select.emit(this.data);
  }
}
