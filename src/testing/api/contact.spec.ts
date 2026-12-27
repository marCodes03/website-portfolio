import contact from '../../../api/contact';
import { post } from './helpers';

const VALID = { name: 'Ana Cruz', email: 'ana@example.com', subject: 'Hello', message: 'I have a project.' };

describe('POST /api/contact', () => {
  const send = vi.fn<typeof fetch>();
  const log = vi.fn();
  const sentEmail = () => JSON.parse(String(send.mock.calls[0][1]?.body));

  beforeEach(() => {
    send.mockReset().mockImplementation(async () => new Response('{"id":"1"}'));
    log.mockReset();
    vi.stubGlobal('fetch', send);
    vi.stubEnv('RESEND_API_KEY', 'test-key');
    vi.spyOn(console, 'error').mockImplementation(log);
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('sends the message and lets the owner reply to the visitor', async () => {
    const response = await contact.fetch(post(VALID));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true });
    expect(send).toHaveBeenCalledTimes(1);
    expect(send.mock.calls[0][0]).toBe('https://api.resend.com/emails');
    expect(sentEmail().reply_to).toBe('ana@example.com');
    expect(sentEmail().subject).toBe('[Portfolio Contact] Hello');
    expect(sentEmail().text).toContain('I have a project.');
  });

  it('escapes HTML typed by the visitor', async () => {
    await contact.fetch(post({ ...VALID, name: '<img src=x>', message: '<script>alert(1)</script>' }));

    expect(sentEmail().html).not.toContain('<script>');
    expect(sentEmail().html).not.toContain('<img');
    expect(sentEmail().html).toContain('&lt;script&gt;');
  });

  it('removes line breaks from the subject so no extra header can be added', async () => {
    await contact.fetch(post({ ...VALID, subject: 'Hi\r\nBcc: other@example.com' }));

    expect(sentEmail().subject).toBe('[Portfolio Contact] Hi Bcc: other@example.com');
  });

  it.each([
    ['a missing name', { name: undefined }],
    ['a blank name', { name: '  ' }],
    ['a missing email', { email: undefined }],
    ['an invalid email', { email: 'not-an-email' }],
    ['a missing subject', { subject: undefined }],
    ['a blank subject', { subject: ' ' }],
    ['a missing message', { message: undefined }],
    ['a message that is not text', { message: 42 }],
    ['a name that is too long', { name: 'a'.repeat(101) }],
    ['an email that is too long', { email: `${'a'.repeat(250)}@b.co` }],
    ['a subject that is too long', { subject: 'a'.repeat(151) }],
    ['a message that is too long', { message: 'a'.repeat(5001) }]
  ])('rejects %s', async (_case, change) => {
    const response = await contact.fetch(post({ ...VALID, ...change }));

    expect(response.status).toBe(400);
    expect(send).not.toHaveBeenCalled();
  });

  it('rejects a body that is not JSON', async () => {
    expect((await contact.fetch(post('not json'))).status).toBe(400);
  });

  it('accepts only POST, and answers OPTIONS', async () => {
    expect((await contact.fetch(new Request('http://localhost/api'))).status).toBe(405);
    expect((await contact.fetch(new Request('http://localhost/api', { method: 'OPTIONS' }))).status).toBe(204);
  });

  it('reports a configuration error when the key is missing', async () => {
    vi.stubEnv('RESEND_API_KEY', '');
    const response = await contact.fetch(post(VALID));

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: 'Server configuration error' });
    expect(send).not.toHaveBeenCalled();
  });

  it.each([
    ['refuses', async () => new Response('{"name":"validation_error","message":"ana@example.com"}', { status: 403 })],
    ['cannot be reached', async () => { throw new TypeError('failed for ana@example.com'); }]
  ])('returns a generic error and logs no visitor details when Resend %s', async (_case, reply) => {
    send.mockImplementation(reply);
    const response = await contact.fetch(post(VALID));

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: 'Failed to send message. Please try again later.' });
    expect(log).toHaveBeenCalled();
    expect(JSON.stringify(log.mock.calls)).not.toContain('ana@example.com');
  });
});
