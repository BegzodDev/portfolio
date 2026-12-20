import { DOCUMENT } from '@angular/common';
import { AfterViewInit, Component, effect, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { switchMap } from 'rxjs';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { TopbarComponent } from './components/topbar/topbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { EducationComponent } from './components/education/education.component';
import { LearningComponent } from './components/learning/learning.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { LanguageChangerComponent } from './components/language-changer/language-changer.component';
import { LayoutService } from './core/services/layout.service';
import { NavService } from './core/services/nav.service';

/** App language code -> BCP 47 tag for <html lang> */
const HTML_LANG: Record<string, string> = {
  us: 'en',
  jp: 'ja',
  ru: 'ru',
  uz: 'uz',
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    TranslocoModule,
    SidebarComponent,
    TopbarComponent,
    HeroComponent,
    SkillsComponent,
    ProjectsComponent,
    ExperienceComponent,
    EducationComponent,
    LearningComponent,
    ContactComponent,
    FooterComponent,
    LanguageChangerComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements AfterViewInit {
  title = 'bekhzod-portfolio';

  private layoutState = inject(LayoutService);
  private transloco = inject(TranslocoService);
  private titleService = inject(Title);
  private meta = inject(Meta);
  private doc = inject(DOCUMENT);
  nav = inject(NavService);

  isMobile = this.layoutState.isMobile;

  constructor() {
    // Keep <html lang>, <title> and the description in sync with the UI language
    this.transloco.langChanges$
      .pipe(
        switchMap((lang) => this.transloco.load(lang)),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        const lang = this.transloco.getActiveLang();
        const title = this.transloco.translate('meta.title');
        const description = this.transloco.translate('meta.description');
        this.doc.documentElement.lang = HTML_LANG[lang] ?? 'en';
        this.titleService.setTitle(title);
        this.meta.updateTag({ name: 'description', content: description });
        this.meta.updateTag({ property: 'og:title', content: title });
        this.meta.updateTag({
          property: 'og:description',
          content: description,
        });
      });

    // On the mobile bar, keep the active link visible (horizontal scroll only)
    effect(() => {
      const id = this.nav.activeId();
      const link = this.doc.querySelector<HTMLElement>(
        `.mobile-nav a[href="#${id}"]`,
      );
      const list = link?.closest<HTMLElement>('.mobile-nav__list');
      if (link && list) {
        list.scrollTo({
          left: link.offsetLeft - list.clientWidth / 2 + link.clientWidth / 2,
          behavior: 'smooth',
        });
      }
    });
  }

  ngAfterViewInit(): void {
    this.nav.observe();
  }
}
