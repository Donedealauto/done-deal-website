const PRIMARY_HOST = 'donedealautogroup.com';
const ALTERNATE_HOSTS = new Set(['done-deal-website.pages.dev', 'www.donedealautogroup.com']);

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (ALTERNATE_HOSTS.has(url.hostname) || (url.hostname === PRIMARY_HOST && url.protocol !== 'https:')) {
    url.protocol = 'https:';
    url.hostname = PRIMARY_HOST;
    url.port = '';
    return Response.redirect(url.toString(), 308);
  }
  return context.next();
}
