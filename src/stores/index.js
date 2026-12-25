import { defineStore } from '#q-app'
import { createPinia } from 'pinia'
import { persist } from './persist.js'

export default defineStore(() => createPinia().use(persist))
