import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

const SITE_URL = 'https://marcodes-web-portfolio.vercel.app';

/** Gives a page its own title, description, canonical address and social tags. The home page uses the ones in index.html. */
@Injectable({ providedIn: 'root' })
export class PageMetaService {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  set(page: { title: string; description: string; path: string }) {
    const url = SITE_URL + page.path;
    this.title.setTitle(page.title);
    this.meta.updateTag({ name: 'description', content: page.description });
    this.meta.updateTag({ property: 'og:type', content: 'article' });
    this.meta.updateTag({ property: 'og:title', content: page.title });
    this.meta.updateTag({ property: 'og:description', content: page.description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ name: 'twitter:title', content: page.title });
    this.meta.updateTag({ name: 'twitter:description', content: page.description });
    this.canonical()?.setAttribute('href', url);
  }

  /** For a page that search engines must not list. */
  setHidden(title: string) {
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'robots', content: 'noindex' });
    this.canonical()?.remove();
  }

  private canonical() {
    return this.document.head.querySelector('link[rel="canonical"]');
  }
}
