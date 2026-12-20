import { Injectable, signal } from '@angular/core';

export interface NavItem {
  id: string;
  label: string;
  ext: string;
}

/**
 * Single source of truth for the section navigation (desktop sidebar and
 * mobile bar) plus a small scroll-spy that tracks the section being read.
 */
@Injectable({ providedIn: 'root' })
export class NavService {
  readonly items: NavItem[] = [
    { id: 'about', label: 'sidebar.nav.about', ext: 'about.ts' },
    { id: 'skills', label: 'sidebar.nav.skills', ext: 'skills.json' },
    { id: 'projects', label: 'sidebar.nav.projects', ext: 'projects.tsx' },
    { id: 'experience', label: 'sidebar.nav.experience', ext: 'experience.log' },
    { id: 'education', label: 'sidebar.nav.education', ext: 'education.md' },
    { id: 'learning', label: 'sidebar.nav.learning', ext: 'learning.md' },
    { id: 'contact', label: 'sidebar.nav.contact', ext: 'contact.json' },
  ];

  readonly activeId = signal(this.items[0].id);

  private observer?: IntersectionObserver;

  /** Call once after the sections are in the DOM. */
  observe(): void {
    if (this.observer || typeof IntersectionObserver === 'undefined') return;

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) this.activeId.set(entry.target.id);
        }
      },
      // A section becomes "active" while it crosses the upper part of the viewport
      { rootMargin: '-15% 0px -55% 0px', threshold: 0 },
    );

    for (const item of this.items) {
      const el = document.getElementById(item.id);
      if (el) this.observer.observe(el);
    }
  }
}
