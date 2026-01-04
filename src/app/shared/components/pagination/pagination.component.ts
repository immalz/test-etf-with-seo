import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, OnChanges } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.scss'
})
export class PaginationComponent implements OnChanges {
  @Input() pageIndex = 0;     // 0-based (Material)
  @Input() pageSize = 12;
  @Input() length = 0;        // total (Material)

  @Output() page = new EventEmitter<PageEvent>();

  pages: number[] = [];
  totalPages = 0;

  ngOnChanges(): void {
    this.totalPages = this.pageSize > 0 ? Math.ceil(this.length / this.pageSize) : 0;
    this.pages = this.totalPages > 0 ? Array.from({ length: this.totalPages }, (_, i) => i) : [];
    // pages ahora es [0,1,2,...] (pageIndex)
  }

  goTo(index: number) {
    if (index < 0 || index >= this.totalPages || index === this.pageIndex) return;
    this.page.emit({ pageIndex: index, pageSize: this.pageSize, length: this.length });
  }

  prev() { this.goTo(this.pageIndex - 1); }
  next() { this.goTo(this.pageIndex + 1); }
}
