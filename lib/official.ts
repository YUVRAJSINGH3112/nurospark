import 'server-only';

const origin = "https://www.nurospark.com";

// Start a fresh Laravel session per submission. Never relay browser cookies,
// signed tokens or redirects between the two origins.
export async function submitOfficial(page: string, endpoint: string, fields: Record<string,string>): Promise<Response> {
  if (![page,endpoint].every(p => p.startsWith('/') && new URL(p, origin).origin === origin)) {
    throw new Error('Invalid service destination');
  }
  const signal = AbortSignal.timeout(20000);
  const session = await fetch(origin + page, {cache: "no-store", redirect: "error", signal});
  if (!session.ok) throw new Error("Could not open a form session");
  const html = await session.text();
  const token = html.match(/name=["'](?:_token|csrf-token)["'][^>]*?(?:value|content)=["']([a-zA-Z0-9]+)["']/i)?.[1];
  const cookies = session.headers.getSetCookie().map(s => s.split(";")[0]).join("; ");
  if (!token || !cookies) throw new Error("Form session unavailable");
  return fetch(origin + endpoint, {
    method: "POST", cache: "no-store", redirect: "manual", signal,
    headers: {
      "Cookie": cookies, "X-CSRF-TOKEN": token, Accept: "application/json",
      "X-Requested-With": "XMLHttpRequest", "Origin": origin, Referer: origin + page
    },
    body: new URLSearchParams({...fields, _token:token})
  });
}