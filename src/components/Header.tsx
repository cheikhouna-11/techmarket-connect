import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Accueil' },
    { href: '/catalogue', label: 'Catalogue' },
    { href: '/a-propos', label: 'À propos' },
    { href: '/contact', label: 'Contact & Paiement' },
  ];

  return (
    <header className='bg-white shadow-md sticky top-0 z-50'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-20'>
          <div className='flex-shrink-0'>
            <Link to='/' className='text-2xl font-bold text-blue-900'>
              TechMarket Diop
            </Link>
          </div>
          <nav className='hidden md:flex md:items-center md:space-x-8'>
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  `text-lg font-medium ${isActive ? 'text-blue-700 border-b-2 border-blue-700' : 'text-gray-700 hover:text-blue-700'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className='flex items-center'>
            <div className='md:hidden'>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className='text-gray-700 hover:text-blue-700 focus:outline-none'
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className='md:hidden bg-white border-t'>
          <div className='px-2 pt-2 pb-3 space-y-1 sm:px-3'>
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100 hover:text-blue-700'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;