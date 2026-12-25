export default [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'title', component: () => import('@/pages/TitlePage.vue') },
      { path: 'hero', name: 'hero', component: () => import('@/pages/HeroPage.vue') },
      { path: 'play', name: 'play', component: () => import('@/pages/PlayPage.vue') },
      { path: 'paths', name: 'paths', component: () => import('@/pages/PathsPage.vue') },
      { path: 'endings', name: 'endings', component: () => import('@/pages/EndingsPage.vue') }
    ]
  },
  { path: '/:catchAll(.*)*', redirect: '/' }
]
