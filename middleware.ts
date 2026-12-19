import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Strip port so 127.0.0.1:3000 / localhost:3000 parse cleanly
  const hostname = (request.headers.get('host') || '').split(':')[0];
  const url = request.nextUrl;

  // Get the subdomain from the hostname
  // Example: elite-hair-studio.booqlyapp.com -> elite-hair-studio
  // Example: elite-hair-studio.localhost -> elite-hair-studio
  const parts = hostname.split('.');
  const subdomain = parts[0];

  // Reserved subdomains that should not be treated as custom links
  const reservedSubdomains = ['www', 'api', 'admin', 'app', 'mail', 'staging', 'dev', 'booqlyapp'];

  // Local / IP hosts are never marketplace subdomains
  const isLocalHost =
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '::1' ||
    hostname.endsWith('.localhost');
  const isIpHost = /^\d{1,3}(\.\d{1,3}){3}$/.test(hostname);

  // Check if this is a subdomain (not the main domain)
  // For *.localhost: salon.localhost -> subdomain
  // For production: subdomain.booqlyapp.com has parts length > 2
  const isSubdomain = isLocalHost
    ? hostname.endsWith('.localhost') && parts[0] !== 'localhost'
    : !isIpHost && parts.length > 2 && !hostname.startsWith('www.');
  const isReserved = reservedSubdomains.includes(subdomain);

  // If it's a valid custom subdomain (not reserved and not the main domain)
  if (isSubdomain && !isReserved && subdomain) {
    // Skip rewriting if the path already starts with /book/
    if (url.pathname.startsWith('/book/')) {
      return NextResponse.next();
    }
    
    // Skip rewriting for static assets (images, fonts, design assets, etc.)
    if (url.pathname.startsWith('/images/') ||
        url.pathname.startsWith('/web/') ||
        url.pathname.startsWith('/screens/') ||
        url.pathname.startsWith('/assets/') ||
        url.pathname.startsWith('/fonts/') ||
        url.pathname.startsWith('/public/') ||
        url.pathname.startsWith('/.well-known/')) {
      return NextResponse.next();
    }
    
    // Rewrite to the booking page with the subdomain as a parameter
    url.pathname = `/book/${subdomain}${url.pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
