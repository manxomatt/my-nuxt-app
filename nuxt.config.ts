import pkg from './package.json'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: false, // Essential for Capacitor
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  routeRules: {
    '/': { prerender: true }
  },
   runtimeConfig: {
    public: {
      otaManifestUrl: process.env.OTA_MANIFEST_URL || 'https://pointhub-s3.s3.ap-southeast-1.amazonaws.com/ota/manifest.json',
      appVersion: pkg.version
    }
  },

  compatibilityDate: '2025-01-15',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})
