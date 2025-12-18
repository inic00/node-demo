import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [ElementPlusResolver()],
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    //
    proxy: {
      '/nodeapi': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/nodeapi/, '')
        // rewrite作用        - 前端发送请求 /nodeapi/user/register
        // - Vite 代理服务器接收到请求
        // - 代理服务器通过 rewrite 函数移除 /nodeapi 前缀
        // - 最终转发到后端的请求变成 http://127.0.0.1:3000/user/register
      }
    }
  }
})
