import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Lädt Variablen aus der Umgebung (Vercel)
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    plugins: [react()],
    define: {
      // WICHTIG: Damit 'process.env.API_KEY' im Browser funktioniert, 
      // müssen wir es hier explizit definieren.
      'process.env.API_KEY': JSON.stringify(env.API_KEY),
      // Fallback für andere process.env Aufrufe, um Fehler zu vermeiden
      'process.env': {} 
    }
  };
});