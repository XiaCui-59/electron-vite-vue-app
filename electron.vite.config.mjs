import { resolve } from 'path'
import { defineConfig,  } from 'electron-vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
export default defineConfig({
  main: {},
  preload: {},
  renderer: {
    resolve: {
      alias: {
        '@renderer': resolve('src/renderer'),
        //增加路径别名
        '@store': resolve('src/renderer/store'),
        '@views': resolve('src/renderer/views'),
        '@router': resolve('src/renderer/router'),
        '@components': resolve('src/renderer/components'),
        '@utils': resolve('src/renderer/utils'),
        '@api': resolve('src/renderer/api'),
      }
    },
    plugins: [
      vue(),
      AutoImport({
          resolvers: [ElementPlusResolver()],
      }),
      Components({
        resolvers: [ElementPlusResolver()],
      }),
    ]
  },
   server: {
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:3000', //访问地址
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '')
        }
      }
    },

})
