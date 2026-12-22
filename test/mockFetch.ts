// Types
type Route = { match: string; status?: number; body?: unknown; error?: Error };

const jsonResponse = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

const urlOf = (input: RequestInfo | URL) =>
  typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;

// Mocks global fetch and answers by the first route whose `match` is part of the url
export const mockFetch = (routes: Route[]) =>
  jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
    const url = urlOf(input);
    const route = routes.find((r) => url.includes(r.match));

    if (!route) throw new Error(`Unexpected request: ${url}`);
    if (route.error) throw route.error;
    return jsonResponse(route.body ?? {}, route.status ?? 200);
  });
