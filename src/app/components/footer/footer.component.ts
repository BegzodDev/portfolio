import { Component } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [TranslocoModule],
  template: `<footer>{{ "footer.copyright" | transloco }}</footer>`,
  styleUrl: './footer.component.scss',
})
export class FooterComponent {}
