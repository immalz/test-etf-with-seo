import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class AppLifecycleService {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  private readonly storageKey = 'construction_seen';

  private onPageHide = () => {
    try {
      localStorage.removeItem(this.storageKey);
    } catch {
    }
  };

  init() {
    if (!this.isBrowser) return;
    window.addEventListener('pagehide', this.onPageHide);
  }
}
