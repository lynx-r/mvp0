// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    "@nuxt/eslint",
    "@nuxt/ui",
    "nuxt-auth-utils",
    "@vueuse/nuxt",
    "nuxt-authorization",
    "@prisma/nuxt",
  ],

  imports: {
    autoImport: true,
  },
  devtools: {
    enabled: true,
  },

  css: ["~/assets/css/main.css"],
  ui: {
    mdc: true,
  },
  routeRules: {
    "/": {
      // prerender: true,
      // swr: 5,
      // ssr: false,
    },
  },
  devServer: {
    host: "127.0.0.1",
  },
  compatibilityDate: "2025-01-15",
  nitro: {
    experimental: {
      database: true,
    },
  },
  eslint: {
    config: {
      stylistic: {
        commaDangle: "never",
        braceStyle: "1tbs",
      },
    },
  },
  authorization: {},
  vite: {
    resolve: {
      alias: {
        ".prisma/client/index-browser":
          "./node_modules/.prisma/client/index-browser.js",
      },
    },
  },
});
