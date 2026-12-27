import { readFileSync } from 'node:fs';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CORE_SKILLS, SkillsComponent } from './skills.component';

const content = readFileSync('docs/portfolio-content.md', 'utf8');

describe('SkillsComponent', () => {
  let fixture: ComponentFixture<SkillsComponent>;
  const names = (id: string) => fixture.componentInstance.groups().find(group => group.id === id)!.skills.map(skill => skill.name);

  beforeEach(async () => {
    fixture = TestBed.createComponent(SkillsComponent);
    await fixture.whenStable();
  });

  it('shows the eight core skills first, in order', () => {
    expect(fixture.componentInstance.groups()[0].id).toBe('core');
    expect(names('core')).toEqual(CORE_SKILLS);
    expect(CORE_SKILLS).toHaveLength(8);
  });

  it('uses the same core list as the content file', () => {
    const line = /\*\*Core skills[^\n]*?\*\* ([^\n]*?)\. When asked/.exec(content)![1];
    expect(line.split(', ')).toEqual(CORE_SKILLS);
  });

  it('keeps the other strong skills on the page, outside Core', () => {
    expect(names('experienced')).toEqual(expect.arrayContaining(['React JS', 'AWS', 'Claude', 'Gemini']));
  });

  it('shows every skill in the content file exactly once', () => {
    const tables = content.slice(content.indexOf('### Backend'), content.indexOf('## 5. Workflow'));
    const expected = new Set([...tables.matchAll(/^\| ([^|]+?) \| \d+% \|/gm)].map(match => match[1]));
    const shown = fixture.componentInstance.groups().flatMap(group => group.skills.map(skill => skill.name));

    expect(shown).toHaveLength(new Set(shown).size);
    expect([...shown].sort()).toEqual([...expected].sort());
  });
});
