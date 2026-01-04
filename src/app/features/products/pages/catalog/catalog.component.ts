import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { SeoService } from '../../../../core/services/seo.service';
import { isPlatformServer } from '@angular/common';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss'
})
export class CatalogComponent implements OnInit {
  seo = inject(SeoService);
  platformId = inject(PLATFORM_ID);
  

  ngOnInit(): void {
    const seoData = {
      title: 'Productos ETFFFFFFF',
      description: 'aaaaaa',
      image: 'https://tallerfantasma.com/assets/images/hero.jpg',
      url: 'https://tallerfantasma.com/productos/todos',
      keywords: 'impresion 3d, pintura, figuras, taller fantasma, modelismo, dioramas, resina'
    }

    // Esto imprimirá en la consola de tu TERMINAL (donde corre npm run dev)
    if (isPlatformServer(this.platformId)) {
      console.log('✅ SSR: Configurando SEO para:', seoData.title);
    }

    this.seo.updateMeta(seoData);

  }
}