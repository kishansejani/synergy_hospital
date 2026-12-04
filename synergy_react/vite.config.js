import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // public/src/assets e src/assets ni copy chhe. Dev server ma e source
  // files ne override kare chhe, etle publicDir fakt build vakhte.
  publicDir: command === 'serve' ? false : 'public',
}))
