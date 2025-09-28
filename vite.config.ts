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
  build: {
    // WebView 性能优化
    target: 'es2018', // 支持更多设备
    cssTarget: 'chrome61', // 兼容更多 WebView
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // 移除 console
        drop_debugger: true, // 移除 debugger
      },
    },
    rollupOptions: {
      output: {
        // 分包策略，减少单个文件大小
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'router-vendor': ['react-router-dom'],
        },
      },
    },
    // 减少产物大小
    chunkSizeWarningLimit: 500,
  },
  server: {
    // 开发环境配置
    host: '0.0.0.0', // 允许外部访问，便于在设备上调试
    port: 3000,
    strictPort: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
  },
})
