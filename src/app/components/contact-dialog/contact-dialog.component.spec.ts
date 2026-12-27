import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToastService } from '../toast/toast.service';
import { ContactDialogComponent } from './contact-dialog.component';

const VALID = { name: 'Ana Cruz', email: 'ana@example.com', subject: 'Hello', message: 'I have a project for you.' };

describe('ContactDialogComponent', () => {
  let fixture: ComponentFixture<ContactDialogComponent>;
  let http: HttpTestingController;
  let closed: number;

  const element = () => fixture.nativeElement as HTMLElement;
  const submitButton = () => element().querySelector<HTMLButtonElement>('button[type=submit]')!;
  const submit = async () => {
    element().querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
  };

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [ContactDialogComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    fixture = TestBed.createComponent(ContactDialogComponent);
    http = TestBed.inject(HttpTestingController);
    closed = 0;
    fixture.componentInstance.closed.subscribe(() => closed++);
    await fixture.whenStable();
  });

  afterEach(() => http.verify());

  it('shows an error linked to each empty field and sends nothing', async () => {
    await submit();

    for (const field of ['name', 'email', 'subject', 'message']) {
      const input = element().querySelector(`#contact-${field}`)!;
      const errorId = input.getAttribute('aria-describedby');
      expect(input.getAttribute('aria-invalid')).toBe('true');
      expect(element().querySelector(`#${errorId}`)?.textContent?.trim()).toBeTruthy();
    }
    http.expectNone('/api/contact');
  });

  it('disables the button and stays open while sending, then closes on success', async () => {
    fixture.componentInstance.contactForm.setValue(VALID);
    await submit();

    const request = http.expectOne('/api/contact');
    expect(request.request.body).toEqual(VALID);
    expect(submitButton().disabled).toBe(true);
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(closed).toBe(0);

    request.flush({ success: true });
    await vi.waitFor(() => expect(closed).toBe(1));
    expect(TestBed.inject(ToastService).toasts().map(toast => toast.kind)).toEqual(['success']);
  });

  it('keeps the typed text and shows an error when sending fails', async () => {
    fixture.componentInstance.contactForm.setValue(VALID);
    await submit();
    http.expectOne('/api/contact').flush({}, { status: 500, statusText: 'Server Error' });

    await vi.waitFor(() =>
      expect(element().querySelector('[role=alert]')?.textContent ?? '').toContain('Something went wrong')
    );
    expect(closed).toBe(0);
    expect(fixture.componentInstance.contactForm.getRawValue()).toEqual(VALID);
    expect(submitButton().disabled).toBe(false);
  });
});
