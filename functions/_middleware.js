// Redirige tout trafic hors du domaine canonique (*.pages.dev, www.)
// vers https://game-makers.fr en 301, en conservant le chemin et la query.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (
    url.hostname === 'game-makers.fr' ||
    url.hostname === 'localhost' ||
    url.hostname === '127.0.0.1'
  ) {
    return context.next();
  }
  url.hostname = 'game-makers.fr';
  url.port = '';
  return Response.redirect(url.toString(), 301);
}
