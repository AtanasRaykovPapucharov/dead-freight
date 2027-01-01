// https://v2.quasar.dev/quasar-cli-vite/quasar-config-file
import { defineConfig } from '#q-app'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig(() => ({
  boot: ['gbh', 'i18n'],
  css: ['app.scss'],
  extras: [], // icons are imported one by one as SVG, fonts come from @fontsource

  build: {
    // <gbh-hub-link> е custom element от gamebookhub.com/embed/hub-link.js
    viteVuePluginOptions: {
      template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith('gbh-') } }
    },
    vueRouterMode: 'hash',
    publicPath: './', // the built game runs from any folder or static host

    // `npm run build:single` packs everything into one HTML file that opens with a double click
    ...(process.env.SINGLE_FILE && {
      distDir: 'dist/single',
      vitePlugins: [[viteSingleFile, { removeViteModuleLoader: true }]]
    })
  },

  devServer: { open: true },

  framework: {
    config: { dark: true },
    iconSet: 'svg-material-symbols-outlined',
    plugins: ['Dialog', 'Notify']
  },

  animations: [],

  pwa: {
    workboxMode: 'GenerateSW',
    injectPWAMetaTags: false,
    extendPWAGenerateSWOptions (cfg) {
      cfg.maximumFileSizeToCacheInBytes = 4 * 1024 * 1024
      cfg.skipWaiting = false // the player decides when to switch, see src-pwa/register-sw.js
      cfg.clientsClaim = true
      // Game Book Hub: страниците винаги минават през мрежата, за да стигнат до пазача (middleware.js) –
      // той приема ?gbh_token от хъба и подновява бисквитката за вход; без мрежа – последната запазена страница.
      // Без предварително кеширане: инсталирането на нов service worker не бива да зависи от бисквитката
      // (иначе при изтекла бисквитка старият остава и файловете получават 401 „Unauthorized“).
      // Файловете се пазят, докато се ползват – после работят и без мрежа. Кешовете са с името на книгата:
      // всички книги са на gamebookhub.com и кешовете са общи за домейна.
      cfg.navigateFallback = null
      cfg.globPatterns = []
      cfg.runtimeCaching = [
        {
          urlPattern: ({ request }) => request.mode === 'navigate',
          handler: 'NetworkFirst',
          options: { cacheName: 'dead-freight-pages', networkTimeoutSeconds: 6, cacheableResponse: { statuses: [200] } }
        },
        {
          // файловете с хеш в името не се променят
          urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.includes('/assets/'),
          handler: 'CacheFirst',
          options: { cacheName: 'dead-freight-assets', cacheableResponse: { statuses: [200] }, expiration: { maxEntries: 400 } }
        },
        {
          urlPattern: ({ url, sameOrigin, request }) =>
            sameOrigin && request.method === 'GET' && !/\/(sw\.js|workbox-[^/]*\.js)$/.test(url.pathname),
          handler: 'StaleWhileRevalidate',
          options: { cacheName: 'dead-freight-files', cacheableResponse: { statuses: [200] }, expiration: { maxEntries: 300 } }
        },
        ...(cfg.runtimeCaching || [])
      ]
    }
  }
}))
