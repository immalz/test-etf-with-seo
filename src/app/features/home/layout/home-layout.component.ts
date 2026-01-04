import { Component, inject, OnInit } from '@angular/core';
import { HeroComponent } from '../components/hero/hero.component';
import { HomeAboutComponent } from "../components/home-about/home-about.component";
import { ServicesComponent } from '../components/services/services.component';
import { SeoService } from '../../../core/services/seo.service';

@Component({
  selector: 'app-home-layout',
  standalone: true,
  imports: [HeroComponent, ServicesComponent, HomeAboutComponent],
  templateUrl: './home-layout.component.html',
  styleUrl: './home-layout.component.scss'
})
export class HomeLayoutComponent implements OnInit{

  seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateMeta({
      title: 'El Taller Fantasma - Impresión y Pintura 3D en Perú',
      description: 'Taller especializado en impresión 3D, pintura y modelado de figuras en Lima, Perú. Creamos dioramas, figuras coleccionables y más.',
      image: 'https://tallerfantasma.com/assets/images/hero.jpg',
      url: 'https://tallerfantasma.com/',
      keywords: 'impresion 3d, pintura, figuras, taller fantasma, modelismo, dioramas, resina'
    });
  }
}
