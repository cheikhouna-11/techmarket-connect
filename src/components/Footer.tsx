import { Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className='bg-blue-900 text-white'>
      <div className='container mx-auto py-8 px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          <div>
            <h3 className='text-xl font-bold mb-4'>TechMarket Diop</h3>
            <p className='text-gray-300'>
              Votre source de confiance pour l'électronique et l'électroménager de qualité.
            </p>
          </div>
          <div>
            <h3 className='text-xl font-bold mb-4'>Liens Rapides</h3>
            <ul className='space-y-2'>
              <li><a href='/' className='hover:text-blue-300'>Accueil</a></li>
              <li><a href='/catalogue' className='hover:text-blue-300'>Catalogue</a></li>
              <li><a href='/a-propos' className='hover:text-blue-300'>À propos</a></li>
              <li><a href='/contact' className='hover:text-blue-300'>Contact & Paiement</a></li>
            </ul>
          </div>
          <div>
            <h3 className='text-xl font-bold mb-4'>Suivez-nous</h3>
            <div className='flex space-x-4'>
              <a href='#' className='hover:text-blue-300'><Facebook size={24} /></a>
              <a href='#' className='hover:text-blue-300'><Twitter size={24} /></a>
              <a href='#' className='hover:text-blue-300'><Instagram size={24} /></a>
            </div>
          </div>
        </div>
        <div className='mt-8 border-t border-gray-700 pt-6 text-center'>
          <p>&copy; 2025 TechMarket Diop. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;