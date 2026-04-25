import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // Симулирует браузер для React
    globals: true, // Позволяет не импортировать describe и it в каждом файле
  },
  server: {
    host: true, // Разрешаем доступ извне контейнера
    port: 5173,
    watch: {
      usePolling: true // Помогает Docker мгновенно замечать изменения файлов
    }
  }
})