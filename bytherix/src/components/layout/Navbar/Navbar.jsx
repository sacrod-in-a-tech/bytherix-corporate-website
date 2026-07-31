import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Heart, Bell, User, Menu } from 'lucide-react';
import NavLinks from './NavLinks';
import MobileMenu from './MobileMenu';
import Container from '../../common/Container';
import { useScrollPosition } from '../../../hooks/useScrollPosition';
import { cn } from '../../../utils/cn';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScrollPosition(24);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/85 backdrop-blur-md shadow-[0_4px_24px_-8px_rgba(10,18,48,0.15)] py-2'
          : 'bg-white py-4'
      )}
    >
      <Container className="flex items-center justify-between gap-4">
             <a href="#home" className="flex items-center gap-2 shrink-0" aria-label="Bytherix home">
          <img
            src="/bytherixlogo.jpg"
            alt="Bytherix"
            className="h-8 w-auto"
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
          <span className="font-display text-xl font-extrabold tracking-tight text-brand-navy-950">
            BY<span className="text-brand-red-500">THERIX</span>
          </span>
        </a>

        {/* Search bar */}
        <div className="hidden md:flex flex-1 max-w-md">
          <div className="flex items-center w-full rounded-pill border border-brand-navy-950/15 pl-4 pr-2 py-2 focus-within:border-brand-teal-500 transition-colors">
            <input
              type="search"
              placeholder="Search"
              aria-label="Search Bytherix"
              className="w-full bg-transparent text-sm outline-none placeholder:text-brand-navy-950/40"
            />
            <span className="grid place-items-center h-7 w-7 rounded-full bg-brand-navy-950 text-white shrink-0">
              <Search className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>

        <NavLinks />

        {/* Action icons */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <IconButton label="Wishlist" icon={Heart} />
          <IconButton label="Notifications" icon={Bell} dot />
          <IconButton label="Account" icon={User} />
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          className="lg:hidden p-2 -mr-2 rounded-full hover:bg-brand-navy-950/5 transition-colors"
        >
          <Menu className="h-6 w-6 text-brand-navy-950" />
        </button>
      </Container>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </motion.header>
  );
}

function IconButton({ icon: Icon, label, dot = false }) {
  return (
    <motion.button
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      aria-label={label}
      className="relative grid place-items-center h-10 w-10 rounded-full text-brand-navy-950/80 hover:text-brand-navy-950 hover:bg-brand-navy-950/5 transition-colors"
    >
      <Icon className="h-[19px] w-[19px]" />
      {dot && (
        <span className="absolute top-2 right-2.5 h-1.5 w-1.5 rounded-full bg-brand-red-500" />
      )}
    </motion.button>
  );
}
