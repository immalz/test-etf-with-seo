import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { TruncatePipe } from '../../pipes/truncate-pipe';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, TruncatePipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss'
})
export class ProductCardComponent {

  @Input() data: any;
  @Output() actionDetail: EventEmitter<any> = new EventEmitter();

  
  goToDetail(): void {
    this.actionDetail.emit(this.data)
  }
}
