import { existsSync, readFileSync } from 'node:fs';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app/app.routes';
import { serverRoutes } from '../app/app.routes.server';
import { PortfolioComponent } from '../app/components/portfolio/portfolio.component';
import { CASE_STUDIES, CaseStudyBlock } from '../app/pages/case-study/case-studies';

const content = readFileSync('docs/portfolio-content.md', 'utf8').replace(/\r\n/g, '\n');
const slugs = Object.keys(CASE_STUDIES) as (keyof typeof CASE_STUDIES)[];

/** Rebuilds the Markdown of a block, so the page and the content file can be compared word for word. */
const toMarkdown = (block: CaseStudyBlock): string => {
  const line = (item: { lead?: string; text: string }) => (item.lead ? `**${item.lead}** ` : '') + item.text;
  switch (block.kind) {
    case 'text': return line(block);
    case 'list': return block.items.map(item => `- ${line(item)}`).join('\n');
    case 'figure': return [...block.images.map(i => `![${i.alt}](../public/${i.src})`), `*${block.caption}*`].join('\n\n');
  }
};

describe.each(slugs)('case study: %s', slug => {
  const study = CASE_STUDIES[slug];
  const written = content.split(`(\`/projects/${slug}\`)\n`)[1].split(/\n###? /)[0];

  it('matches the approved text in the content file', () => {
    const sections = study.sections.map(s => `#### ${s.heading}\n\n${s.blocks.map(toMarkdown).join('\n\n')}`).join('\n\n');
    expect(written.slice(written.indexOf('\n#### ')).trim()).toBe(sections);
    for (const block of study.intro) expect(written).toContain(toMarkdown(block));
    for (const line of [`**Title:** ${study.title}`, `**Summary:** ${study.summary}`, `<${study.link}>`, ...study.facts.map(f => `**${f.label}:** ${f.value}`)]) {
      expect(written).toContain(line);
    }
  });

  it('has its images, is built ahead of time, and is in the sitemap', () => {
    const images = [...study.intro, ...study.sections.flatMap(s => s.blocks)].flatMap(b => (b.kind === 'figure' ? b.images : []));
    for (const image of images) expect(existsSync(`public/${image.src}`), image.src).toBe(true);
    expect(serverRoutes.map(r => r.path)).toContain(`projects/${slug}`);
    expect(readFileSync('public/sitemap.xml', 'utf8')).toContain(`/projects/${slug}</loc>`);
  });

  it('is linked from its project, and sets its own title', async () => {
    const projects = TestBed.configureTestingModule({ providers: [provideRouter(routes)] }).createComponent(PortfolioComponent).componentInstance.projects;
    expect(projects.some(p => p.caseStudyUrl === `/projects/${slug}`)).toBe(true);
    await RouterTestingHarness.create(`/projects/${slug}`);
    expect(document.title).toBe(study.pageTitle);
    expect(document.head.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(`https://marcodes-web-portfolio.vercel.app/projects/${slug}`);
  });
});
