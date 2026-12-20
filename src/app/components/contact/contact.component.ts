import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { ScrollRevealDirective } from '../../../shared/directives/animations-pipe';

interface ContactItem {
  label: string;
  value: string;
  href: string;
  /** true for http(s) links: opened in a new tab with noopener noreferrer */
  external: boolean;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, TranslocoModule, ScrollRevealDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  items: ContactItem[] = [
    {
      label: 'contact.items.email',
      value: 'begzodpublic@gmail.com',
      href: 'mailto:begzodpublic@gmail.com',
      external: false,
    },
    {
      label: 'contact.items.linkedin',
      value: 'linkedin.com/in/bekhzod-qodirboev',
      href: 'https://www.linkedin.com/in/bekhzod-qodirboev-a38b0a262',
      external: true,
    },
    {
      label: 'contact.items.github',
      value: 'github.com/BegzodDev',
      href: 'https://github.com/BegzodDev',
      external: true,
    },
  ];
  showFunc(item: any) {
    console.log(item);
  }
  availability = ['location', 'graduation', 'available', 'relocation'];
}
