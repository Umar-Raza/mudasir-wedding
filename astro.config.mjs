// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Deploy ke baad `site` ko asli link se badal dena (WhatsApp preview image ke liye zaroori)
export default defineConfig({
  site: 'https://mubashar-wedding.netlify.app',
  vite: {
    plugins: [tailwindcss()],
  },
});
