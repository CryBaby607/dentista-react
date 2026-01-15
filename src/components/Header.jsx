import { useState, useEffect } from 'react';
import MaterialIcon from './MaterialIcon';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detectar scroll para cambiar estilo del header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: 'Nosotros' },
    { href: '#services', label: 'Servicios' },
    { href: '#team', label: 'Equipo' },
    { href: '#faq', label: 'FAQ' }
  ];

  return (
    <header className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-100 transition-all duration-300 ${scrolled ? 'shadow-sm' : ''}`}>
      <div className="px-6 md:px-12 py-5 flex items-center justify-between max-w-[1400px] mx-auto">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="size-10 flex items-center justify-center text-slate-900">
            <MaterialIcon name="dentistry" className="text-3xl" />
          </div>
          <h2 className="text-slate-900 text-2xl font-serif font-bold tracking-tight">BrightSmile</h2>
        </div>

        {/* Navegación Desktop */}
        <div className="hidden md:flex items-center gap-10">
          <nav className="flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                className="text-slate-600 text-sm font-medium hover:text-slate-900 transition-colors uppercase tracking-wider"
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            className="group relative px-6 py-2.5 overflow-hidden bg-slate-900 text-white text-sm font-medium transition-all hover:bg-slate-800"
            href="#contact"
          >
            <span className="relative z-10">Agendar Cita</span>
          </a>
        </div>

        {/* Botón menú móvil */}
        <button
          className="md:hidden text-slate-900 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <MaterialIcon name={mobileMenuOpen ? 'close' : 'menu'} className="text-2xl" />
        </button>
      </div>

      {/* Menú móvil */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-6 py-4">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                className="text-slate-600 text-sm font-medium hover:text-slate-900 transition-colors uppercase tracking-wider py-2"
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              className="mt-2 px-6 py-2.5 bg-slate-900 text-white text-sm font-medium text-center hover:bg-slate-800 transition-all"
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
            >
              Agendar Cita
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;