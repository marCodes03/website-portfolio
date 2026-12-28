import { Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { AboutComponent } from '../../components/about/about.component';
import { ExperienceComponent } from '../../components/experience/experience.component';
import { SkillsComponent } from '../../components/skills/skills.component';
import { CareerPathComponent } from '../../components/career-path/career-path.component';
import { PortfolioComponent } from '../../components/portfolio/portfolio.component';
import { JourneyComponent } from '../../components/journey/journey.component';
import { OffScreenActivitiesComponent } from '../../components/off-screen-activities/off-screen-activities.component';
import { CertificatesComponent } from '../../components/certificates/certificates.component';
import { CtaBandComponent } from '../../components/cta-band/cta-band.component';

/** The home page: every section, plus the fade as each one scrolls into view. */
@Component({
  selector: 'app-home',
  imports: [
    HeroComponent,
    AboutComponent,
    ExperienceComponent,
    SkillsComponent,
    CareerPathComponent,
    PortfolioComponent,
    JourneyComponent,
    OffScreenActivitiesComponent,
    CertificatesComponent,
    CtaBandComponent
  ],
  template: `
    <app-hero />
    <app-about />
    <app-experience />
    <app-skills />
    <app-career-path />
    <app-portfolio />
    <app-journey />
    <app-off-screen-activities />
    <app-certificates />
    <app-cta-band />
  `
})
export class HomeComponent {
  private readonly el = inject(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      // Skip the scroll reveal when it cannot run safely (reduced motion, or no IntersectionObserver)
      // so nothing is ever left hidden.
      if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      // Scroll reveal: fade only. Moving the section too shifts buttons under the pointer and loses clicks (CHG-0039).
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('opacity-100');
              entry.target.classList.remove('opacity-0');
            } else if (!entry.target.contains(document.activeElement)) {
              // Never re-hide a section that holds keyboard focus.
              entry.target.classList.add('opacity-0');
              entry.target.classList.remove('opacity-100');
            }
          });
        },
        // threshold 0: a section starts revealing as soon as its top enters the viewport, so even a
        // section much taller than the screen can never stay hidden.
        { threshold: 0, rootMargin: '0px 0px -10% 0px' }
      );

      // Select all section tags and observe them
      const sections = this.el.nativeElement.querySelectorAll('section');
      sections.forEach((section: HTMLElement) => {
        section.classList.add('transition-opacity', 'duration-1000', 'ease-out');
        // Never hide what the visitor is already looking at (no flash on load or on a deep link).
        const rect = section.getBoundingClientRect();
        if (rect.top >= window.innerHeight || rect.bottom <= 0) {
          section.classList.add('opacity-0');
        }
        observer.observe(section);
        // Keyboard focus inside a section reveals it at once, so focus is never on hidden content.
        section.addEventListener('focusin', () => {
          section.style.transitionDuration = '0ms';
          section.classList.add('opacity-100');
          section.classList.remove('opacity-0');
        });
      });

      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
