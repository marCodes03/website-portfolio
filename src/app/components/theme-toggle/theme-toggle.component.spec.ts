import { readFileSync } from 'node:fs';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ThemeToggleComponent } from './theme-toggle.component';

const root = document.documentElement;

/** The inline script from the real index.html, so the test fails if the two drift apart. */
const headScript = /<script>([\s\S]*?)<\/script>/.exec(readFileSync('src/index.html', 'utf8'))![1];

function runHeadScript(options: { saved?: string; systemDark?: boolean; storageBlocked?: boolean }) {
  const storage = {
    getItem: () => {
      if (options.storageBlocked) throw new Error('storage blocked');
      return options.saved ?? null;
    }
  };
  new Function('localStorage', 'matchMedia', headScript)(storage, () => ({ matches: options.systemDark ?? false }));
}

describe('theme before first paint', () => {
  afterEach(() => root.classList.remove('dark'));

  it.each([
    [{ saved: 'dark' }, true],
    [{ saved: 'light', systemDark: true }, false],
    [{ systemDark: true }, true],
    [{ systemDark: false }, false],
    [{ storageBlocked: true, systemDark: true }, true],
    [{ storageBlocked: true, systemDark: false }, false]
  ])('%o loads dark: %s', (options, dark) => {
    runHeadScript(options);
    expect(root.classList.contains('dark')).toBe(dark);
  });
});

describe('ThemeToggleComponent', () => {
  let fixture: ComponentFixture<ThemeToggleComponent>;
  const button = () => (fixture.nativeElement as HTMLElement).querySelector('button')!;

  const create = async () => {
    fixture = TestBed.createComponent(ThemeToggleComponent);
    await fixture.whenStable();
  };

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    root.classList.remove('dark');
  });

  it('takes its starting state from the page', async () => {
    root.classList.add('dark');
    await create();
    expect(button().getAttribute('aria-label')).toBe('Switch to light mode');
  });

  it('switches the page and saves the choice', async () => {
    await create();
    button().click();
    await fixture.whenStable();
    expect(root.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(button().getAttribute('aria-label')).toBe('Switch to light mode');
  });

  it('still switches when storage is blocked', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('storage blocked');
    });
    await create();
    button().click();
    await fixture.whenStable();
    expect(root.classList.contains('dark')).toBe(true);
  });
});
