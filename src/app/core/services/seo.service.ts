import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class SeoService {
  constructor(
    private meta: Meta,
    private title: Title,
    @Inject(DOCUMENT) private dom: Document,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  updateMeta(data: {
    title?: string;
    description?: string;
    image?: string;
    url?: string;
    keywords?: string;
  }) {
    const {
      title = 'El Taller Fantasma',
      description = 'Tienda de impresión 3D',
      image = 'https://tallerfantasma.com/assets/images/hero.jpg',
      url = 'https://tallerfantasma.com/',
      keywords = 'impresión 3D, figuras'
    } = data;

    // 1. Título
    this.title.setTitle(title);

    // 2. Metas estándar (name)
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'keywords', content: keywords });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });

    // 3. Open Graph (property)
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'og:url', content: url });

    // 4. Twitter (name)
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: image });

    // 5. Canonical (con manejo de error)
    this.updateCanonicalUrl(url);
  }

  private updateCanonicalUrl(url: string) {
    try {
      let link: HTMLLinkElement | null = this.dom.querySelector("-link[rel='canonical']");
      if (!link) {
        link = this.dom.createElement('link');
        link.setAttribute('rel', 'canonical');
        this.dom.head.appendChild(link);
      }
      link.setAttribute('href', url);
    } catch (e) {
      console.error('Error actualizando canonical:', e);
    }
  }
}