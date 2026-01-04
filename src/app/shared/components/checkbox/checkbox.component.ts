import { Component, ElementRef, EventEmitter, Input, Output, SimpleChanges, ViewChild } from '@angular/core';

@Component({
  selector: 'app-checkbox',
  standalone: true,
  imports: [],
  templateUrl: './checkbox.component.html',
  styleUrl: './checkbox.component.scss'
})
export class CheckboxComponent {

 // id único para el input/label (si no te lo pasan)
 @Input() id = `chk-${Math.random().toString(36).slice(2, 10)}`;

 // texto opcional
 @Input() label = '';

 // estado controlado desde afuera
 @Input() checked = false;

 // estado indeterminado (para “selección parcial”)
 @Input() indeterminate = false;

 // deshabilitar si lo necesitas
 @Input() disabled = false;

 // salida: SOLO booleano
 @Output() checkedChange = new EventEmitter<boolean>();

 // opcional: si quieres el evento nativo
 @Output() change = new EventEmitter<Event>();

 @ViewChild('inputEl') inputEl!: ElementRef<HTMLInputElement>;

 ngAfterViewInit(): void {
   this.applyIndeterminate();
 }

 ngOnChanges(changes: SimpleChanges): void {
   // si cambia desde afuera, reflejar en el input
   if (changes['indeterminate']) {
     this.applyIndeterminate();
   }
 }

 onInputChange(ev: Event) {
   const input = ev.target as HTMLInputElement;
   this.checkedChange.emit(input.checked);
   this.change.emit(ev);
 }

 private applyIndeterminate() {
   if (this.inputEl?.nativeElement) {
     this.inputEl.nativeElement.indeterminate = this.indeterminate;
   }
 }
}