import { Component, inject, OnInit } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent implements OnInit{

  seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateMeta({
      title: 'Servicios - Impresión 3D, Modelado y Pintura | El Taller Fantasma',
      description: 'Ofrecemos servicios de impresión 3D, modelado digital, pintura de figuras y restauración de piezas coleccionables.',
      url: 'https://tallerfantasma.com/servicios',
      image: 'https://tallerfantasma.com/assets/images/warhammer.jpg',
      keywords: 'impresion 3d, modelado, pintura, restauración, dioramas'
    });
  }
}
