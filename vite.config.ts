import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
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
