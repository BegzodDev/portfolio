import { Injectable, signal } from '@angular/core';

/** Must match the CSS breakpoint (max-width: 860px) used by the shell/sidebar. */
const MOBILE_QUERY = '(max-width: 860px)';

@Injectable({ providedIn: 'root' })
export class LayoutService {
  private mediaQuery = window.matchMedia(MOBILE_QUERY);

  isMobile = signal(this.mediaQuery.matches);

  constructor() {
    this.mediaQuery.addEventListener('change', (e) => {
      this.isMobile.set(e.matches);
    });
  }
}
