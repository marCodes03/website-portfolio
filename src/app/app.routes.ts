import { Routes } from '@angular/router';

const notFound = () => import('./pages/not-found/not-found.component').then(m => m.NotFoundComponent);

/** `section` is the header link shown as current while the page has no such section of its own. */
const caseStudy = (slug: string) => ({
  path: `projects/${slug}`,
  loadComponent: () => import('./pages/case-study/case-study.component').then(m => m.CaseStudyComponent),
  data: { slug, section: 'projects' }
});

export const routes: Routes = [
  { path: '', pathMatch: 'full', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent), data: { section: 'home' } },
  caseStudy('capataz'),
  caseStudy('fintrack'),
  // Built as a file, which vercel.json serves with status 404 for any unknown address.
  { path: 'not-found', loadComponent: notFound },
  { path: '**', loadComponent: notFound }
];
