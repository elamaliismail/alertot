import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bell, Search } from 'lucide-react';
import { NAV_ITEMS } from '../constants/navigation';
import { useProductStore } from '../store/useProductStore';

export default function AppLayout({ children }) {
  const alerts = useProductStore((state) => state.alerts);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-ink">
      <aside className="glass-panel fixed inset-y-0 left-0 z-30 hidden w-72 px-5 py-6 lg:block">
        <div className="flex justify-center pt-10">
          <span className="flex h-28 w-36 items-center justify-center overflow-hidden">
            <img src="/alerto-logo.jpeg" alt="ALERTO" className="h-full w-full object-contain" />
          </span>
        </div>
        <nav className="mt-16 space-y-2">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  isActive ? 'bg-primary text-white shadow-lg shadow-blue-500/20' : 'text-slate-600 hover:bg-slate-100 hover:text-ink'
                }`
              }
            >
              <item.icon size={18} aria-hidden="true" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="min-h-screen bg-[#f8fafc] lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/70 px-4 py-4 backdrop-blur-xl lg:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <nav className="flex gap-1 overflow-x-auto lg:hidden">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2 text-sm font-medium ${isActive ? 'bg-primary text-white' : 'text-slate-600'}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="hidden min-w-0 max-w-sm flex-1 items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-500 shadow-sm md:flex">
              <Search size={16} aria-hidden="true" />
              <span>Recherche rapide stock, SKU, categorie</span>
            </div>
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="ml-auto flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700 shadow-sm"
            >
              <Bell size={16} className="text-critical" aria-hidden="true" />
              <span>{alerts.length} critiques</span>
            </motion.div>
          </div>
        </header>
        <main className="mx-auto min-h-[calc(100vh-73px)] max-w-7xl bg-[#f8fafc] px-4 py-8 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
