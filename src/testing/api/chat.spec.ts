import chat from '../../../api/chat';
import { post } from './helpers';

const geminiReply = (text: string) =>
  new Response(JSON.stringify({ candidates: [{ content: { role: 'model', parts: [{ text }] } }] }), {
    headers: { 'content-type': 'application/json' }
  });

describe('POST /api/chat', () => {
  const gemini = vi.fn<typeof fetch>();

  beforeEach(() => {
    gemini.mockReset().mockImplementation(async () => geminiReply('Marco builds .NET and Angular apps.'));
    vi.stubGlobal('fetch', gemini);
    vi.stubEnv('GEMINI_API_KEY', 'test-key');
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('returns the reply from the model', async () => {
    const response = await chat(post({ message: 'Who is Marco?' }));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ reply: 'Marco builds .NET and Angular apps.' });
  });

  it.each([
    ['missing', {}],
    ['blank', { message: '   ' }],
    ['not text', { message: 5 }],
    ['501 characters long', { message: 'a'.repeat(501) }]
  ])('rejects a message that is %s', async (_case, body) => {
    expect((await chat(post(body))).status).toBe(400);
    expect(gemini).not.toHaveBeenCalled();
  });

  it('accepts only POST, and answers OPTIONS', async () => {
    expect((await chat(new Request('http://localhost/api'))).status).toBe(405);
    expect((await chat(new Request('http://localhost/api', { method: 'OPTIONS' }))).status).toBe(204);
  });

  it('reports a configuration error when the key is missing', async () => {
    vi.stubEnv('GEMINI_API_KEY', '');
    expect((await chat(post({ message: 'Hi' }))).status).toBe(500);
    expect(gemini).not.toHaveBeenCalled();
  });

  it('returns 502 with the fixed apology, and no error detail, when the model fails', async () => {
    gemini.mockImplementation(async () => new Response('{"error":{"code":400,"message":"secret detail"}}', { status: 400 }));
    const response = await chat(post({ message: 'Hi' }));
    const body = await response.text();

    expect(response.status).toBe(502);
    expect(body).toContain('I apologize');
    expect(body).not.toContain('secret detail');
  });
});
