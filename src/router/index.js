import { defineRouter } from '#q-app'
import { createRouter, createWebHashHistory } from 'vue-router'
import routes from './routes.js'

export default defineRouter(() => createRouter({
  // Inside the game the page looks after its own scroll position.
  scrollBehavior: (to, from) => (to.path === from.path ? false : { left: 0, top: 0 }),
  routes,
  history: createWebHashHistory(import.meta.env.QUASAR_VUE_ROUTER_BASE)
}))
