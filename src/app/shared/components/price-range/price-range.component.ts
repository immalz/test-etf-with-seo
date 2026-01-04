import { Component, ElementRef, ViewChild, AfterViewInit, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-price-range',
  standalone: true,
  imports: [],
  templateUrl: './price-range.component.html',
  styleUrl: './price-range.component.scss'
})
export class PriceRangeComponent implements AfterViewInit {
  @ViewChild('rangeMin', { static: true }) rangeMin!: ElementRef<HTMLInputElement>;
  @ViewChild('rangeMax', { static: true }) rangeMax!: ElementRef<HTMLInputElement>;
  @ViewChild('progress', { static: true }) progress!: ElementRef<HTMLDivElement>;
  @ViewChild('inputMin', { static: true }) inputMin!: ElementRef<HTMLInputElement>;
  @ViewChild('inputMax', { static: true }) inputMax!: ElementRef<HTMLInputElement>;

  @Output() priceChange = new EventEmitter<{ min: number; max: number }>();

  minPrice: number = 0;
  maxPrice: number = 5000;
  priceGap: number = 50;

  ngAfterViewInit() {
    this.updateSlider();
  }

  onInputChange() {
    let min = parseInt(this.inputMin.nativeElement.value);
    let max = parseInt(this.inputMax.nativeElement.value);

    if (max - min < this.priceGap) {
      if (this.inputMin.nativeElement === document.activeElement) {
        min = max - this.priceGap;
        this.inputMin.nativeElement.value = min.toString();
      } else {
        max = min + this.priceGap;
        this.inputMax.nativeElement.value = max.toString();
      }
    }

    this.minPrice = min;
    this.maxPrice = max;

    this.rangeMin.nativeElement.value = min.toString();
    this.rangeMax.nativeElement.value = max.toString();

    this.updateSlider();
    this.priceChange.emit({ min: this.minPrice, max: this.maxPrice });
  }

  onRangeChange() {
    let min = parseInt(this.rangeMin.nativeElement.value);
    let max = parseInt(this.rangeMax.nativeElement.value);

    if (max - min < this.priceGap) {
      if (this.rangeMin.nativeElement === document.activeElement) {
        min = max - this.priceGap;
        this.rangeMin.nativeElement.value = min.toString();
      } else {
        max = min + this.priceGap;
        this.rangeMax.nativeElement.value = max.toString();
      }
    }

    this.minPrice = min;
    this.maxPrice = max;

    this.inputMin.nativeElement.value = min.toString();
    this.inputMax.nativeElement.value = max.toString();

    this.updateSlider();
    this.priceChange.emit({ min: this.minPrice, max: this.maxPrice });
  }

  private updateSlider() {
    const min = parseInt(this.rangeMin.nativeElement.value);
    const max = parseInt(this.rangeMax.nativeElement.value);
    const percentMin = (min / parseInt(this.rangeMin.nativeElement.max)) * 100;
    const percentMax = (max / parseInt(this.rangeMax.nativeElement.max)) * 100;

    this.progress.nativeElement.style.left = percentMin + '%';
    this.progress.nativeElement.style.right = (100 - percentMax) + '%';
  }
}