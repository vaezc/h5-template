import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  css: {
    // PostCSS 会自动读取 postcss.config.js 配置
    postcss: './postcss.config.js',
    modules: {
      // CSS Modules 配置
      localsConvention: 'camelCase', // 转换为驼峰命名
    },
    preprocessorOptions: {
      less: {
        // Less 配置
        javascriptEnabled: true,
      },
    },
  },
})
