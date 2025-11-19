import { Phone, Mail, MapPin } from 'lucide-react';
import { toast } from 'sonner';

const Contact = () => {
  const whatsappUrl = 'https://wa.me/221785707126?text=Bonjour,+je+veux+commander+un+produit';

  const handleWhatsAppOrder = () => {
    window.open(whatsappUrl, '_blank');
    toast.success('Redirection vers WhatsApp pour finaliser votre commande !');
  };

  return (
    <div className='container mx-auto px-4 sm:px-6 lg:px-8 py-16'>
      <div className='max-w-4xl mx-auto'>
        <h1 className='text-4xl font-extrabold text-center text-gray-900 mb-8'>Contact & Paiement</h1>
        <p className='text-center text-lg text-gray-600 mb-12'>
          Pour toute commande ou question, le moyen le plus simple et le plus rapide est de nous contacter via WhatsApp. Notre équipe est prête à vous assister.
        </p>

        <div className='text-center mb-12'>
          <button 
            onClick={handleWhatsAppOrder}
            className='bg-green-500 text-white font-bold py-4 px-8 rounded-full text-lg hover:bg-green-600 transition duration-300 ease-in-out shadow-lg'
          >
            Commander via WhatsApp
          </button>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 text-center'>
          <div className='flex flex-col items-center p-6 bg-gray-50 rounded-lg'>
            <Phone className='w-10 h-10 text-blue-700 mb-4' />
            <h3 className='text-xl font-semibold mb-2'>Téléphone</h3>
            <a href='tel:+221785707126' className='text-blue-600 hover:underline'>+221 78 570 71 26</a>
          </div>
          <div className='flex flex-col items-center p-6 bg-gray-50 rounded-lg'>
            <Mail className='w-10 h-10 text-blue-700 mb-4' />
            <h3 className='text-xl font-semibold mb-2'>Email</h3>
            <a href='mailto:contact@techmarketdiop.com' className='text-blue-600 hover:underline'>contact@techmarketdiop.com</a>
          </div>
          <div className='flex flex-col items-center p-6 bg-gray-50 rounded-lg'>
            <MapPin className='w-10 h-10 text-blue-700 mb-4' />
            <h3 className='text-xl font-semibold mb-2'>Adresse</h3>
            <p className='text-gray-600'>Dakar, Sénégal</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;