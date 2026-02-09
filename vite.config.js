import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    cssCodeSplit: true,
    sourcemap: false,
    target: "es2019",
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (id.includes("react") || id.includes("react-router-dom")) return "vendor-react";
          if (id.includes("flowbite")) return "vendor-flowbite";
          return "vendor";
        },
      },
    },
  },
})
