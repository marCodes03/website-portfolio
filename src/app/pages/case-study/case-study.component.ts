import { NgOptimizedImage, NgTemplateOutlet } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CtaBandComponent } from '../../components/cta-band/cta-band.component';
import { PageMetaService } from '../../shared/page-meta.service';
import { CASE_STUDIES, CaseStudySlug } from './case-studies';

/** One project's own page (CHG-0034). The route's `slug` picks the text. */
@Component({
  selector: 'app-case-study',
  imports: [CtaBandComponent, NgOptimizedImage, NgTemplateOutlet],
  template: `
    <article aria-labelledby="case-study-title">
      <header class="section-frosted px-gutter pt-10 pb-12 md:pt-14 md:pb-16">
        <div class="max-w-[1200px] mx-auto text-left">
          <a href="/#projects" class="tap-44 inline-flex items-center gap-1 text-accent font-semibold no-underline">
            <span class="material-symbols-outlined text-lg" aria-hidden="true">chevron_left</span>
            <span class="underline underline-offset-4">All projects</span>
          </a>
          <p class="mt-8 font-label-caps text-label-caps text-accent tracking-widest">CASE STUDY</p>
          <h1 id="case-study-title" class="mt-4 max-w-4xl font-headline-lg text-headline-lg md:text-[44px] md:leading-tight font-bold text-text [overflow-wrap:anywhere]">{{ study.title }}</h1>
          <p class="mt-4 max-w-2xl text-body-lg text-text-muted">{{ study.summary }}</p>
          <dl class="mt-8 flex flex-col md:flex-row md:flex-wrap gap-x-12 gap-y-4">
            @for (fact of study.facts; track fact.label) {
              <div>
                <dt class="text-body-sm font-semibold text-accent">{{ fact.label }}</dt>
                <dd class="text-body-md text-text">{{ fact.value }}</dd>
              </div>
            }
          </dl>
          <a [href]="study.link" target="_blank" rel="noopener noreferrer" class="btn-primary no-underline mt-8">
            Visit live site
            <span class="material-symbols-outlined" aria-hidden="true">arrow_outward</span>
          </a>
        </div>
      </header>

      <div class="section-white px-gutter py-12 md:py-20">
        <div class="max-w-[1200px] mx-auto text-left">
          @if (study.intro.length) {
            <div class="mb-8 max-w-3xl">
              <ng-container [ngTemplateOutlet]="content" [ngTemplateOutletContext]="{ $implicit: study.intro, priority: true }" />
            </div>
          }
          @for (part of study.sections; track part.heading) {
            <div class="grid md:grid-cols-12 gap-x-12 gap-y-4 border-t border-border py-8 md:py-12 first:border-t-0 first:pt-0">
              <h2 class="md:col-span-4 font-headline-md text-headline-md font-semibold text-text">{{ part.heading }}</h2>
              <div class="md:col-span-8 min-w-0">
                <ng-container [ngTemplateOutlet]="content" [ngTemplateOutletContext]="{ $implicit: part.blocks }" />
              </div>
            </div>
          }
        </div>
      </div>
    </article>

    <app-cta-band />

    <ng-template #content let-blocks let-priority="priority">
      <div class="space-y-6">
        @for (block of blocks; track $index) {
          @switch (block.kind) {
            @case ('text') {
              <p class="max-w-[70ch] text-body-md text-text/80">
                @if (block.lead) { <strong class="text-text">{{ block.lead }}</strong>&ngsp; }{{ block.text }}
              </p>
            }
            @case ('list') {
              <ul class="max-w-[70ch] list-disc pl-5 space-y-3 text-body-md text-text/80 marker:text-accent">
                @for (item of block.items; track item.text) {
                  <li>@if (item.lead) { <strong class="text-text">{{ item.lead }}</strong>&ngsp; }{{ item.text }}</li>
                }
              </ul>
            }
            @case ('figure') {
              <figure class="space-y-4">
                @for (image of block.images; track image.src) {
                  <img [ngSrc]="image.src" [width]="image.width" [height]="image.height" [alt]="image.alt" [priority]="!!priority"
                       class="w-full h-auto rounded-xl border border-border"
                       [style.max-width.px]="image.width < 800 ? image.width / 2 : null">
                }
                <figcaption class="text-body-sm text-text-muted">{{ block.caption }}</figcaption>
              </figure>
            }
          }
        }
      </div>
    </ng-template>
  `
})
export class CaseStudyComponent {
  private readonly slug = inject(ActivatedRoute).snapshot.data['slug'] as CaseStudySlug;
  readonly study = CASE_STUDIES[this.slug];

  constructor() {
    inject(PageMetaService).set({
      title: this.study.pageTitle,
      description: this.study.description,
      path: `/projects/${this.slug}`
    });
  }
}
