// Old URL kept alive: permanent redirect to the SEO-friendly path.
export const GET = () => new Response(null, { status: 301, headers: { location: '/contact-us' } });
