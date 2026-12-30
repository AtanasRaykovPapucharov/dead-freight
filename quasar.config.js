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
      cfg.maximumFileSizeToCacheInBytes = 4 * 1024 * 1024 // everything, so the whole game plays offline
      cfg.skipWaiting = false // the player decides when to switch, see src-pwa/register-sw.js
      cfg.clientsClaim = true
    }
  }
}))
