import { readCookie, verifySession } from './api/_lib/session.js'

// Bloqueia todo o portal (páginas, arquivos JS/CSS e API) para quem não está logado.
// Ficam abertos só a tela de login, a API de login e o ícone.
export const config = {
  matcher: '/((?!login$|login\\.html$|api/auth|favicon\\.svg$).*)',
}

export default async function middleware(request) {
  const session = await verifySession(readCookie(request.headers.get('cookie')))
  if (session) return new Response(null, { headers: { 'x-middleware-next': '1' } })

  const url = new URL(request.url)
  if (url.pathname.startsWith('/api/')) {
    return new Response(JSON.stringify({ error: 'unauthorized' }), {
      status: 401,
      headers: { 'content-type': 'application/json' },
    })
  }
  const login = new URL('/login', url)
  if (url.pathname !== '/') login.searchParams.set('next', url.pathname + url.search)
  return Response.redirect(login, 302)
}
