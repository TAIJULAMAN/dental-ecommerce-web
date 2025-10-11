import { defineConfig } from 'vite'
import { createRequire } from 'module'
import tailwindcss from '@tailwindcss/vite'


export default defineConfig({
  plugins: [
    tailwindcss(),
     
  ],
});
