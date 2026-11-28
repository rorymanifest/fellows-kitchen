// Password gate for the Fellows Bakery website (Vercel Routing Middleware).
//
// Runs on Vercel before every page request. Until a visitor enters the
// correct password, they are sent to /coming-soon. The password lives
// in the SITE_PASSWORD environment variable in Vercel, never in this file.
// Clean URLs are on (see vercel.json), so pages are served without ".html".
//
// - To LAUNCH the site publicly: delete SITE_PASSWORD in Vercel and redeploy.
// - To CHANGE the password: edit SITE_PASSWORD in Vercel and redeploy.
//   (Everyone will need to enter the new password.)

export const config = {
  // Run on every path except the files the Coming Soon page itself needs.
  matcher: ['/((?!images/|styles\\.css|favicon\\.ico).*)'],
};

const COOKIE = 'fellows_access';
const THIRTY_DAYS = 60 * 60 * 24 * 30;
const COMING_SOON = '/coming-soon';

// The cookie stores a hash of the password, not the password itself.
async function tokenFor(password) {
  const data = new TextEncoder().encode(`fellows-bakery:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

function redirect(location, extraHeaders = {}) {
  return new Response(null, { status: 303, headers: { Location: location, ...extraHeaders } });
}

export default async function middleware(request) {
  const password = process.env.SITE_PASSWORD;

  // No password set in Vercel = site is open to everyone.
  if (!password) return;

  const { pathname } = new URL(request.url);

  // Password form submitted from the Coming Soon page.
  if (pathname === '/unlock') {
    if (request.method !== 'POST') return redirect(COMING_SOON);
    const form = await request.formData();
    if (String(form.get('password') || '') === password) {
      const token = await tokenFor(password);
      return redirect('/', {
        'Set-Cookie': `${COOKIE}=${token}; Path=/; Max-Age=${THIRTY_DAYS}; HttpOnly; Secure; SameSite=Lax`,
      });
    }
    return redirect(`${COMING_SOON}?error=1`);
  }

  // The Coming Soon page is always viewable.
  if (pathname === COMING_SOON || pathname === '/coming-soon.html') return;

  // Let visitors through if they already entered the right password.
  const cookies = request.headers.get('cookie') || '';
  const match = cookies.match(new RegExp(`(?:^|;\\s*)${COOKIE}=([a-f0-9]+)`));
  if (match && match[1] === (await tokenFor(password))) return;

  return new Response(null, { status: 307, headers: { Location: COMING_SOON } });
}
