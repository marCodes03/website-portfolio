import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'projects/capataz', renderMode: RenderMode.Prerender },
  { path: 'projects/fintrack', renderMode: RenderMode.Prerender },
  { path: 'not-found', renderMode: RenderMode.Prerender },
  // Local server only: Vercel serves the built files (see vercel.json).
  { path: '**', renderMode: RenderMode.Server, status: 404 }
];
