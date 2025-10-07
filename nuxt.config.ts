import { createResolver } from "nuxt/kit";
import path from "path";
import { fileURLToPath } from "url";
const resolver = createResolver(import.meta.url);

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
      // external: [".prisma/client/index-browser"],
      alias: {
        // ".prisma/client/index-browser": resolver.resolve(
        // "./app/generated/prisma/index-browser.js"
        // ),
        // ".prisma/client/default": resolver.resolve(
        // "./app/generated/prisma/default.js"
        // ),
      },
    },
  },
});
