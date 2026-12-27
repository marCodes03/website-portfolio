import { checkRateLimit } from '../../../api/_lib/request-guard';
import { post } from './helpers';

const request = (headers: Record<string, string>) => new Request('http://localhost/api', { method: 'POST', headers });

describe('rate limiting without Upstash', () => {
  beforeEach(() => {
    vi.stubEnv('UPSTASH_REDIS_REST_URL', '');
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', '');
    vi.stubEnv('VERCEL_ENV', '');
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('allows 10 requests a minute from one client, then returns 429 until the minute passes', async () => {
    vi.useFakeTimers();
    for (let i = 0; i < 10; i++) {
      expect(await checkRateLimit(post({}, 'busy'), {})).toBeNull();
    }
    expect((await checkRateLimit(post({}, 'busy'), {}))?.status).toBe(429);
    expect(await checkRateLimit(post({}, 'someone-else'), {})).toBeNull();

    vi.advanceTimersByTime(61_000);
    expect(await checkRateLimit(post({}, 'busy'), {})).toBeNull();
  });

  it('identifies the client by the headers Vercel sets, not by one a client can fake', async () => {
    for (let i = 0; i < 10; i++) {
      await checkRateLimit(request({ 'x-vercel-forwarded-for': 'real', 'x-real-ip': `r${i}`, 'x-forwarded-for': `f${i}` }), {});
      await checkRateLimit(request({ 'x-real-ip': 'real-2', 'x-forwarded-for': `f${i}` }), {});
    }
    expect((await checkRateLimit(request({ 'x-vercel-forwarded-for': 'real' }), {}))?.status).toBe(429);
    expect((await checkRateLimit(request({ 'x-real-ip': 'real-2', 'x-forwarded-for': 'new' }), {}))?.status).toBe(429);
  });

  it('refuses every request on Vercel with 503', async () => {
    vi.stubEnv('VERCEL_ENV', 'production');
    const response = await checkRateLimit(post({}), { 'X-Test': 'cors' });

    expect(response?.status).toBe(503);
    expect(response?.headers.get('X-Test')).toBe('cors');
  });
});
