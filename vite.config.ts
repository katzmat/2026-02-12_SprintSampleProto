import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  define: {
    __COMMIT_HASH__: JSON.stringify(
      process.env.VITE_COMMIT_HASH ?? 'dev'
    ),
  },
})
