// @ts-check
import { defineConfig } from 'astro/config';

// The site is published at the root of marineestate.co.za (see public/CNAME).
// For a GitHub project-site address instead, set site to https://<owner>.github.io
// and base to '/<repo>'.
export default defineConfig({
  site: 'https://marineestate.co.za',
  base: '/',
  trailingSlash: 'always',
  output: 'static',
});
