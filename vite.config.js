import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';
export default defineConfig({base:'./',build:{assetsInlineLimit:process.env.VITE_EMBED?1e6:4096},plugins:[react()]});
