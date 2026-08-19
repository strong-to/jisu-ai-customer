// client/vite.config.js
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  // node_modules 曾以 root 安装，默认 cache 目录不可写；改到项目内可写路径
  cacheDir: '.vite-cache',
  server: {
    port: 5173,
  },
});
