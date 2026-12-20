import { Component, inject } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import { NavService } from '../../core/services/nav.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [TranslocoModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  nav = inject(NavService);
}
