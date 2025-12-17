## Travel Package Booking – React + Tailwind

Modern, image-friendly travel package booking UI built with **React**, **Vite**, and **Tailwind CSS**.

### Tech stack

- **Framework**: React (Vite)
- **Styling**: Tailwind CSS + custom gradients
- **Routing**: `react-router-dom`
- **Fonts**: Poppins, Inter (Google Fonts)

### Project structure (key folders)

- `src/App.jsx` – Route definitions for all pages (Home, Destinations, Packages, Booking, Auth, Dashboard, Specials, Offers, Reviews, Blog, About, Contact, Admin, Legal).
- `src/layouts/MainLayout.jsx` – Shared layout with navbar and footer.
- `src/pages/` – Individual page shells for each module.
- `src/data/mockData.js` – Mock data for destinations, packages, offers, and reviews.

### Run the project

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start dev server:

   ```bash
   npm run dev
   ```

3. Open the local URL shown in the terminal (usually `http://localhost:5173`).

### Deploy to GitHub Pages

#### Option 1: Automated Deployment (Recommended)

1. Push your code to GitHub repository
2. Go to your repository **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions**
4. The GitHub Actions workflow will automatically deploy on every push to `main` or `master` branch

#### Option 2: Manual Deployment

1. Update the repository name in `vite.config.js` if different from `Travel-package-booking`
2. Build and deploy:

   ```bash
   npm run deploy
   ```

   This will:
   - Build the project (`npm run build`)
   - Deploy to the `gh-pages` branch using `gh-pages`

3. Go to your repository **Settings** → **Pages**
4. Under **Source**, select the `gh-pages` branch and `/ (root)` folder
5. Your site will be available at `https://<username>.github.io/<repository-name>/`

**Note**: Make sure to update the `GITHUB_REPOSITORY_NAME` in `vite.config.js` to match your actual repository name, or set it as an environment variable.

### How to extend

- **Replace mock data**: Swap `src/data/mockData.js` with real API calls or data from your backend.
- **Integrate auth**: Connect `/auth` and `/dashboard` routes to your auth provider (e.g. Firebase / custom API).
- **Payments**: Wire the booking summary and “Proceed to payment” CTA to a payment gateway (Razorpay, Stripe, etc.).
- **Design polish**: Refine gradients, imagery, and spacing in `HomePage.jsx`, `MainLayout.jsx`, and page components using Tailwind utility classes.
