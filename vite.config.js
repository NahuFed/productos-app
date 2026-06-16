import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        unauthorized: '401.html',
        notFound: '404.html',
        register: 'src/pages/register.html',
        productos: 'src/pages/productos.html',
        users: 'src/pages/users.html',
      },
    },
  },
})