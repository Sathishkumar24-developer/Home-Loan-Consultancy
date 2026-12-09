import { faqs, loadContent } from '$lib/server/parse-content';
export const load = () => { const content = loadContent(); return { content, faqs: faqs(content) }; };
