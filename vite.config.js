import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
 pluging: [react()],
 server:{
  proxy:{
    "/api": {
      target: "https://oop-api.onrender.com",
      changeOrigin:true,
      secure: true,
      rewrite: (path)=> path.replace(/^\/api/, "")
    }
  }
 }
})