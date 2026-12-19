export default defineNuxtPlugin((nuxtApp) => {
  const router = useRouter()
  const options = useRuntimeConfig().public.gtm

  nuxtApp.hook('app:mounted', () => {
    if (!options.id) {
      return
    }

    const loadGtm = async () => {
      const { createGtm, useGtm } = await import('@gtm-support/vue-gtm')

      nuxtApp.vueApp.use(createGtm({
        id: options.id,
        enabled: true,
        loadScript: true,
        vueRouter: options.enableRouterSync ? router : undefined,
        ignoredViews: options.ignoredViews,
        trackOnNextTick: options.trackOnNextTick,
      }))

      const route = router.currentRoute.value
      const gtm = useGtm()

      if (!gtm) {
        throw new Error('Google Tag Manager plugin was not initialized')
      }

      gtm.trackView(String(route.name ?? route.path), route.fullPath)
    }

    const scheduleGtm = () => {
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(loadGtm, { timeout: 3000 })
      } else {
        window.setTimeout(loadGtm, 2000)
      }
    }

    if (document.readyState === 'complete') {
      scheduleGtm()
    } else {
      window.addEventListener('load', scheduleGtm, { once: true })
    }
  })
})
