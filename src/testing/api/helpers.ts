let nextClient = 1;

/** A POST from a new client each time, so one test never uses up another test's rate limit. */
export function post(body: unknown, client = `10.0.0.${nextClient++}`): Request {
  return new Request('http://localhost/api', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-real-ip': client },
    body: typeof body === 'string' ? body : JSON.stringify(body)
  });
}
