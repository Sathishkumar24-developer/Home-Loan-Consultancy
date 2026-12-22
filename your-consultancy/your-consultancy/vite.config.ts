import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-static';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    sveltekit({
      adapter: adapter({ pages: 'build', assets: 'build', strict: true }),
      alias: { '$lib': 'src/lib' },
      // CSP lives here so SvelteKit can add nonces/hashes for its own inline bootstrap script.
      csp: {
        mode: 'auto',
        directives: {
          'default-src': ['self'], 'script-src': ['self'], 'style-src': ['self', 'unsafe-inline'],
          'img-src': ['self', 'data:'], 'font-src': ['self'], 'connect-src': ['self'],
          'object-src': ['none'], 'base-uri': ['self'], 'form-action': ['self'], 'frame-ancestors': ['none']
        }
      }
    })
  ]
});
