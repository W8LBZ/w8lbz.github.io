import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://w8lbz.github.io',
  // Astro's toolbar shows only under `npm run dev`; off so the preview looks like the real site.
  devToolbar: { enabled: false },
  // The old w8lbz.org page addresses, for when the domain moves here.
  redirects: {
    '/about-w8lbz': '/about/',
    '/repeaters-w8lbz': '/repeaters/',
    '/ve-testing-w8lbz': '/licensing/',
    '/membership-information-w8lbz': '/join/',
    '/events-w8lbz': '/events/',
    '/fox-hunt-11225-w8lbz': '/events/#fox-hunt',
    '/nets-w8lbz': '/repeaters/',
    '/conditions-w8lbz': '/links/',
    '/links-w8lbz': '/links/',
    '/member-login-w8lbz': 'https://minutes.w8lbz.org/',
  },
});
