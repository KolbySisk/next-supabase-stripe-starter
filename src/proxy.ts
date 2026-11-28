import { createServerClient } from '@supabase/ssr';
import { type NextRequest, NextResponse } from 'next/server';

import { matchesPrefix, noindexPrefixes, protectedPrefixes } from '@/config/routes';
import { defaultLocale, hasLocale, matchLocale } from '@/i18n/config';
import { buildCsp, generateNonce } from '@/lib/security/csp';

/**
 * すべてのページリクエストの入口。
 * 1. ロケール付与（/ → /ja）
 * 2. CSP nonce の生成とセキュリティヘッダー付与
 * 3. 会員・運営領域の認証ガード（※最終的な認可はサーバー処理と RLS で必ず再確認する）
 * 4. 非公開領域への X-Robots-Tag: noindex 付与（noindex はアクセス制御の代替ではない）
 */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const segments = pathname.split('/');
  const maybeLocale = segments[1];

  if (!hasLocale(maybeLocale)) {
    const locale = matchLocale(request.headers.get('accept-language')) ?? defaultLocale;
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
    url.search = search;
    return NextResponse.redirect(url, 308);
  }

  const restPath = `/${segments.slice(2).join('/')}`;
  const isProtected = matchesPrefix(restPath, protectedPrefixes);
  const isNoindex = matchesPrefix(restPath, noindexPrefixes);

  const nonce = generateNonce();
  const csp = buildCsp({
    nonce,
    isDev: process.env.NODE_ENV === 'development',
    supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
  });

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);
  requestHeaders.set('Content-Security-Policy', csp);
  requestHeaders.set('x-locale', maybeLocale);

  let response = NextResponse.next({ request: { headers: requestHeaders } });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  let isAuthenticated = false;

  if (supabaseUrl && supabaseAnon) {
    const supabase = createServerClient(supabaseUrl, supabaseAnon, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          for (const { name, value } of cookiesToSet) request.cookies.set(name, value);
          response = NextResponse.next({ request: { headers: requestHeaders } });
          for (const { name, value, options } of cookiesToSet) {
            response.cookies.set(name, value, { ...options, httpOnly: true, secure: true, sameSite: 'lax' });
          }
        },
      },
    });
    // getUser() は Supabase Auth サーバーでトークンを検証する（getSession() は検証しないため使用しない）
    const { data } = await supabase.auth.getUser();
    isAuthenticated = Boolean(data.user);
  }

  if (isProtected && !isAuthenticated) {
    const url = request.nextUrl.clone();
    url.pathname = `/${maybeLocale}/login`;
    url.search = '';
    // 戻り先は同一オリジンの相対パスのみ許可（オープンリダイレクト防止は login 側でも検証）
    url.searchParams.set('next', pathname);
    const redirect = NextResponse.redirect(url, 307);
    redirect.headers.set('X-Robots-Tag', 'noindex, nofollow');
    redirect.headers.set('Cache-Control', 'no-store');
    return redirect;
  }

  response.headers.set('Content-Security-Policy', csp);
  if (isNoindex) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    response.headers.set('Cache-Control', 'private, no-store');
  }
  return response;
}

export const config = {
  // プリフェッチも認証ガードを通す（除外すると保護領域の RSC ペイロードが漏れる恐れがある）
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|icon.svg|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml|woff2?)$).*)',
  ],
};
