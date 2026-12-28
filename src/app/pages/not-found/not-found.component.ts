import { Component, inject } from '@angular/core';
import { PageMetaService } from '../../shared/page-meta.service';

@Component({
  selector: 'app-not-found',
  template: `
    <div class="section-frosted px-gutter min-h-[60vh] flex items-center">
      <div class="max-w-[1200px] w-full mx-auto py-16 text-left space-y-6">
        <h1 class="font-headline-lg text-headline-lg font-bold text-text">Page not found</h1>
        <p class="max-w-xl text-body-lg text-text-muted">This page does not exist or has moved.</p>
        <div class="flex flex-wrap gap-4">
          <a href="/" class="btn-primary no-underline">Go to the home page</a>
          <a href="/#projects" class="btn-secondary no-underline">See the projects</a>
        </div>
      </div>
    </div>
  `
})
export class NotFoundComponent {
  constructor() {
    inject(PageMetaService).setHidden('Page not found | Marco O. Amira');
  }
}
