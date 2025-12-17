import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const navLinkBase =
  'px-3 py-2 rounded-full text-sm font-medium transition-colors hover:bg-white/10'

function MainLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <NavLink to="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="h-9 w-9 rounded-2xl bg-hero-gradient shadow-lg" />
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold tracking-wide text-teal-300">
                WanderWave
              </span>
              <span className="text-xs text-slate-400">Travel Packages</span>
            </div>
          </NavLink>

          <nav className="hidden items-center gap-1 rounded-full bg-white/5 px-2 py-1 text-xs font-medium text-slate-200 shadow-sm ring-1 ring-white/10 md:flex">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `${navLinkBase} ${isActive ? 'bg-white/20 text-white' : 'text-slate-200'}`
              }
              end
            >
              Home
            </NavLink>
            <NavLink
              to="/destinations"
              className={({ isActive }) =>
                `${navLinkBase} ${isActive ? 'bg-white/20 text-white' : 'text-slate-200'}`
              }
            >
              Destinations
            </NavLink>
            <NavLink
              to="/packages"
              className={({ isActive }) =>
                `${navLinkBase} ${isActive ? 'bg-white/20 text-white' : 'text-slate-200'}`
              }
            >
              Packages
            </NavLink>
            <NavLink
              to="/specials"
              className={({ isActive }) =>
                `${navLinkBase} ${isActive ? 'bg-white/20 text-white' : 'text-slate-200'}`
              }
            >
              Special
            </NavLink>
            <NavLink
              to="/offers"
              className={({ isActive }) =>
                `${navLinkBase} ${isActive ? 'bg-white/20 text-white' : 'text-slate-200'}`
              }
            >
              Offers
            </NavLink>
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                `${navLinkBase} ${isActive ? 'bg-white/20 text-white' : 'text-slate-200'}`
              }
            >
              Blog
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <NavLink
              to="/dashboard"
              className="hidden text-xs font-medium text-slate-300 hover:text-white md:inline-block"
            >
              My Trips
            </NavLink>
            <NavLink
              to="/auth/login"
              className="rounded-full bg-white text-xs font-semibold text-slate-900 px-4 py-2 shadow-sm hover:bg-slate-100"
            >
              Sign in
            </NavLink>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex flex-col gap-1.5 p-2 hover:bg-white/10 rounded-lg transition"
              aria-label="Toggle menu"
            >
              <span className={`w-5 h-0.5 bg-slate-200 transition-transform ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`w-5 h-0.5 bg-slate-200 transition-opacity ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`w-5 h-0.5 bg-slate-200 transition-transform ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-slate-950/95 backdrop-blur">
            <nav className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-2">
              <NavLink
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-medium transition ${isActive ? 'bg-white/20 text-white' : 'text-slate-200 hover:bg-white/10'}`
                }
                end
              >
                Home
              </NavLink>
              <NavLink
                to="/destinations"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-medium transition ${isActive ? 'bg-white/20 text-white' : 'text-slate-200 hover:bg-white/10'}`
                }
              >
                Destinations
              </NavLink>
              <NavLink
                to="/packages"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-medium transition ${isActive ? 'bg-white/20 text-white' : 'text-slate-200 hover:bg-white/10'}`
                }
              >
                Packages
              </NavLink>
              <NavLink
                to="/specials"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-medium transition ${isActive ? 'bg-white/20 text-white' : 'text-slate-200 hover:bg-white/10'}`
                }
              >
                Special
              </NavLink>
              <NavLink
                to="/offers"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-medium transition ${isActive ? 'bg-white/20 text-white' : 'text-slate-200 hover:bg-white/10'}`
                }
              >
                Offers
              </NavLink>
              <NavLink
                to="/blog"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-medium transition ${isActive ? 'bg-white/20 text-white' : 'text-slate-200 hover:bg-white/10'}`
                }
              >
                Blog
              </NavLink>
              <NavLink
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-medium transition ${isActive ? 'bg-white/20 text-white' : 'text-slate-200 hover:bg-white/10'}`
                }
              >
                My Trips
              </NavLink>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-white/5 bg-slate-950/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} WanderWave Travel Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <NavLink to="/legal/terms" className="hover:text-slate-300 transition">
              Terms & Conditions
            </NavLink>
            <NavLink to="/legal/privacy" className="hover:text-slate-300 transition">
              Privacy Policy
            </NavLink>
            <NavLink to="/legal/refunds" className="hover:text-slate-300 transition">
              Refund & Cancellation
            </NavLink>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default MainLayout
