import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  it('shows the header and footer around the page', () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('app-header')).toBeTruthy();
    expect(page.querySelector('main#main-content router-outlet')).toBeTruthy();
    expect(page.querySelector('app-footer')).toBeTruthy();
  });

  it('moves focus to the content from the skip link, without leaving the page', () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(App);
    document.body.append(fixture.nativeElement);
    fixture.detectChanges();
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    fixture.nativeElement.querySelector('.skip-link').dispatchEvent(click);
    expect(click.defaultPrevented).toBe(true);
    expect(document.activeElement?.id).toBe('main-content');
    fixture.nativeElement.remove();
  });
});

describe('pages', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter(routes)] }));

  it.each([
    ['/', 'app-hero'],
    ['/projects/capataz', 'app-case-study'],
    ['/projects/fintrack', 'app-case-study'],
    ['/projects/smart-farming', 'app-not-found'],
    ['/anything-else', 'app-not-found']
  ])('%s shows %s', async (url, selector) => {
    const harness = await RouterTestingHarness.create(url);
    const page = harness.fixture.nativeElement as HTMLElement;
    expect(page.querySelector(selector)).toBeTruthy();
    expect(page.querySelectorAll('h1')).toHaveLength(1);
  });
});
