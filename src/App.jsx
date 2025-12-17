import { Routes, Route } from 'react-router-dom'
import './App.css'
import MainLayout from './layouts/MainLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import DestinationsPage from './pages/DestinationsPage.jsx'
import DestinationDetailPage from './pages/DestinationDetailPage.jsx'
import PackagesPage from './pages/PackagesPage.jsx'
import PackageDetailPage from './pages/PackageDetailPage.jsx'
import BookingPage from './pages/BookingPage.jsx'
import AuthPage from './pages/AuthPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import SpecialsPage from './pages/SpecialsPage.jsx'
import OffersPage from './pages/OffersPage.jsx'
import ReviewsPage from './pages/ReviewsPage.jsx'
import BlogPage from './pages/BlogPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import AdminPage from './pages/AdminPage.jsx'
import LegalPage from './pages/LegalPage.jsx'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/destinations" element={<DestinationsPage />} />
        <Route path="/destinations/:slug" element={<DestinationDetailPage />} />
        <Route path="/packages" element={<PackagesPage />} />
        <Route path="/packages/:id" element={<PackageDetailPage />} />
        <Route path="/booking/:id" element={<BookingPage />} />
        <Route path="/auth/:mode" element={<AuthPage />} />
        <Route path="/dashboard/*" element={<DashboardPage />} />
        <Route path="/specials" element={<SpecialsPage />} />
        <Route path="/offers" element={<OffersPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin/*" element={<AdminPage />} />
        <Route path="/legal/:type" element={<LegalPage />} />
      </Route>
    </Routes>
  )
}

export default App
