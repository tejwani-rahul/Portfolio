import { env } from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function productionGoogleTagManager() {
  return {
    name: 'production-google-tag-manager',
    apply: 'build',
    transformIndexHtml: {
      order: 'pre',
      handler() {
        if (env.VERCEL_ENV !== 'production') return []

        return [
          {
            tag: 'script',
            children: `(function(w,d,s,l,i){
              if (!['rahulraja.dev', 'www.rahulraja.dev'].includes(w.location.hostname)) return;
              w[l]=w[l]||[];
              w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
              var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
              j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
              f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-WVQ2GQM2');`,
            injectTo: 'head-prepend',
          },
          {
            tag: 'noscript',
            children: '<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WVQ2GQM2" height="0" width="0" style="display:none;visibility:hidden"></iframe>',
            injectTo: 'body-prepend',
          },
        ]
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    productionGoogleTagManager(),
    react(),
    tailwindcss()
  ],
})
