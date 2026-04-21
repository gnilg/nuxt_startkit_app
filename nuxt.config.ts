import MyTheme from './app/config/theme';

// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
   '@primevue/nuxt-module',
   '@nuxtjs/tailwindcss',
   '@pinia/nuxt',
   'pinia-plugin-persistedstate/nuxt',
   '@nuxtjs/color-mode',
   'nuxt-toast'
  ],

  toast: {
    
    settings: {
      // Global iziToast settings applied to all toasts
      rtl: true,
      position: 'topRight',
      timeout: 3000,
      // ... see https://github.com/marcelodolza/iziToast for all options
    }
  },

   colorMode: {
    preference: 'light',
    fallback: 'light',
  },


 routeRules: {
  '/users/**': { appLayout: 'dashboard' },
  '/admin/**': { appLayout: 'dashboard' },
  '/auth/**': { appLayout: 'auth' },
  '/**': {
    headers: {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'X-XSS-Protection': '1; mode=block'
    }
  }
},

  // Configuration PrimeVue
  primevue: {
    usePrimeVue: true,
    options: {
      ripple: true,
      inputStyle: 'filled', // ou 'outlined'
      theme: {
        preset: MyTheme.preset,
        options : MyTheme.options
      },
      
    },
    // Auto-import des composants PrimeVue
    components: {
      prefix: 'Prime',
      include: '*' // ou spécifiez les composants : ['Button', 'DataTable', 'Dialog']
    },
    // Import des directives
    directives: {
      include: ['Tooltip', 'Ripple']
    }
  },

  // Runtime config pour Laravel API
  runtimeConfig: {
    public: {
      apiUrl: 'http://127.0.0.1:8000'
    }
  },


  // SSR et optimisations
  ssr: true,

  // Auto-imports personnalisés
  // imports: {
  //   dirs: [
  //     'stores',
  //     'composables/**'
  //   ]
  // },

  // Configuration TypeScript
  typescript: {
    strict: true,
    typeCheck: false,
    shim: false
  },

  // CSS global
  css: [
    'primeicons/primeicons.css',    
    './app/assets/css/main.css', // votre CSS personnalisé
    
  ],

  // Configuration Tailwind
    tailwindcss: {
      cssPath: '~/assets/css/tailwind.css',
      configPath: 'tailwind.config.js',
      exposeConfig: false,
      viewer: true,
    },


  // Headers de sécurité
  nitro: {
  devProxy: {
    '/api': {
      target: 'http://localhost:8000/api',
      changeOrigin: true,
      prependPath: true,
      cookieDomainRewrite: 'localhost',
      
      
    },
     '/sanctum': {
        target: 'http://localhost:8000/sanctum',
        changeOrigin: true,
        cookieDomainRewrite: 'localhost',
        prependPath: true,
        
        
      }
    
  },
  compressPublicAssets: true,
  
}
})