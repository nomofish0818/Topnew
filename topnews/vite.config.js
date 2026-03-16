import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path';


// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 8080,
    proxy: {
      '/api': {
        target: 'https://apis.tianapi.com/guonei',  //需要跨域的url
        ws: true,                                    //代理webSocket
        changeOrigin: true,                          //允许跨域
        rewrite: (path) => {
          return path.replace(/\/api/, '')
        }
      },
    }
  },

  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src') // 将'@'映射到src目录
    }
  }
})
