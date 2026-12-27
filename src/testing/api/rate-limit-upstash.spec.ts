import { checkRateLimit } from '../../../api/_lib/request-guard';
import { post } from './helpers';

// Separate file: request-guard creates its Upstash client once, and each test file gets a fresh copy of it.
describe('rate limiting with Upstash', () => {
  const upstash = vi.fn<typeof fetch>();
  const log = vi.fn();

  beforeEach(() => {
    log.mockReset();
    vi.stubEnv('UPSTASH_REDIS_REST_URL', 'https://upstash.test');
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', 'token');
    vi.stubEnv('VERCEL_ENV', 'production');
    vi.stubGlobal('fetch', upstash);
    vi.spyOn(console, 'error').mockImplementation(log);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('refuses the request with 503 when Upstash reports an error', async () => {
    upstash.mockImplementation(async () => new Response('{"error":"down"}', { status: 400 }));

    expect((await checkRateLimit(post({ message: 'private words' }), {}))?.status).toBe(503);
    expect(upstash).toHaveBeenCalled();
    expect(JSON.stringify(log.mock.calls)).not.toContain('private words');
  });
});
