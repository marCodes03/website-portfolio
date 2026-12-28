import { readFileSync } from 'node:fs';
import { TestBed } from '@angular/core/testing';
import { CertificatesComponent } from '../app/components/certificates/certificates.component';
import { ExperienceComponent } from '../app/components/experience/experience.component';
import { JourneyComponent } from '../app/components/journey/journey.component';
import { PortfolioComponent } from '../app/components/portfolio/portfolio.component';

// Award facts confirmed by the owner (CHG-0032). They appear in several sections, so check that they agree.
const content = readFileSync('docs/portfolio-content.md', 'utf8');
const create = <T>(component: new () => T) => TestBed.createComponent(component).componentInstance;

describe('award facts agree across the site', () => {
  it('dates the IT Skills Olympics 2022, as 1st Runner-up', () => {
    const { certificates, upperMarquee } = create(CertificatesComponent);
    const card = certificates.find(c => c.subtitle === '11th IT Skills Olympics')!;
    const milestone = create(JourneyComponent).milestones.find(m => m.title.includes('IT Skills Olympics'))!;

    expect(card).toMatchObject({ year: '2022', title: expect.stringContaining('1st Runner-up (2nd Place)') });
    expect(milestone.year).toBe('2022');
    expect(upperMarquee.find(item => item.title.includes('Android Dev'))).toMatchObject({ year: '2022', title: expect.stringContaining('1st Runner-up') });
    expect(content.split('\n').filter(line => /IT Skills Olympics/.test(line) && /2023/.test(line))).toEqual([]);
  });

  it('gives each VestiCare version its own role, year and result', () => {
    const job = create(ExperienceComponent).jobs.find(j => j.company.startsWith('VestiCare'))!;
    const project = create(PortfolioComponent).projects.find(p => p.title === 'VestiCare App')!;

    for (const lines of [job.achievements, project.contributions]) {
      expect(lines.find(line => line.startsWith('Version 2 (2022)'))).toMatch(/Main Developer.*1st Runner-up \(2nd Place\)/);
      expect(lines.find(line => line.startsWith('Version 1 (2020)'))).toMatch(/Assistant Programmer.*3rd place in the Technology Category/);
    }
  });

  it('lists Philam-Lifehackers in Certificates and Journey', () => {
    expect(create(CertificatesComponent).certificates.find(c => c.title.includes('Philam-Lifehackers'))?.year).toBe('2020');
    expect(create(JourneyComponent).milestones.find(m => m.title.includes('Philam-Lifehackers'))?.year).toBe('2020');
  });

  it('gives each award in the strip the same year as the content file', () => {
    for (const { title, year } of create(CertificatesComponent).upperMarquee) {
      const row = content.split('\n').find(line => line.startsWith(`| ${title}`));
      expect(row, title).toContain(`| ${year} |`);
    }
  });
});
