import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/quiz_how_much_you_are_adorable/',
  plugins: [react()],
});
