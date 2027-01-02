import { type NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';

export async function middleware(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico
     * - assets/ (public assets)
     * - pagefind/ (search index)
     * - skills/video/ files (example pictures, many on one page)
     */
    '/((?!_next/static|_next/image|favicon.ico|assets/|pagefind/|skills/video/[^/]+\\.(?:webp|mp4)$).*)',
  ],
};
