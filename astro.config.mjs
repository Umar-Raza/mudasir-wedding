// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Asli link. WhatsApp preview ki tasveer isi pate se aati hai, link badle to yahan bhi badlein.
export default defineConfig({
  site: 'https://mudasir-wedding.vercel.app',
  vite: {
    plugins: [tailwindcss()],
  },
});
