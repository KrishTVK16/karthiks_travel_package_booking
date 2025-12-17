import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Get repository name from environment variable or use default
// For GitHub Pages, set GITHUB_REPOSITORY_NAME to your repo name
const repoName = process.env.GITHUB_REPOSITORY_NAME || 'karthiks_travel_package_booking'
const base = process.env.NODE_ENV === 'production' ? `/${repoName}/` : '/'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: base,
})
