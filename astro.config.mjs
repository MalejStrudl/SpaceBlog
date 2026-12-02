// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Každá stránka se vygeneruje jako složka s index.html (např. /clanky/index.html)
  build: { format: 'directory' },
  trailingSlash: 'ignore',
});
