import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChatBotComponent } from './chat-bot.component';

describe('ChatBotComponent history', () => {
  let fixture: ComponentFixture<ChatBotComponent>;
  let http: HttpTestingController;

  /** Asks a question, answers it, and returns the history that was sent with it. */
  const ask = (question: string, answer: string | null) => {
    fixture.componentInstance.send(question);
    const request = http.expectOne('/api/chat');
    expect(request.request.body.message).toBe(question);
    if (answer === null) {
      request.flush({}, { status: 502, statusText: 'Bad Gateway' });
    } else {
      request.flush({ reply: answer });
    }
    return request.request.body.history;
  };

  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    TestBed.configureTestingModule({
      imports: [ChatBotComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    fixture = TestBed.createComponent(ChatBotComponent);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => vi.restoreAllMocks());

  it('sends no history with the first question, not even the greeting', () => {
    expect(ask('Tell me about Eyeko', 'An Android app.')).toEqual([]);
  });

  it('sends the earlier question and answer with a follow-up', () => {
    ask('Tell me about Eyeko', 'An Android app.');

    expect(ask('What language?', 'Java.')).toEqual([
      { role: 'user', text: 'Tell me about Eyeko' },
      { role: 'model', text: 'An Android app.' }
    ]);
  });

  it('leaves the apology out after a failure', () => {
    ask('Who is Marco?', null);

    expect(ask('Try again', 'A software engineer.')).toEqual([{ role: 'user', text: 'Who is Marco?' }]);
  });

  it('sends at most 6 earlier messages', () => {
    for (let i = 0; i < 5; i++) {
      ask(`q${i}`, `a${i}`);
    }
    expect(ask('last', 'ok').map((turn: { text: string }) => turn.text)).toEqual(['q2', 'a2', 'q3', 'a3', 'q4', 'a4']);
  });
});
