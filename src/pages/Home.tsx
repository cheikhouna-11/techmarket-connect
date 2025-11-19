import { ThumbsUp, Truck, ShieldCheck } from 'lucide-react';

const Home = () => {
  const benefits = [
    { icon: <ThumbsUp className='w-10 h-10 text-blue-700' />, title: 'Qualité Garantie', description: 'Des produits authentiques et durables.' },
    { icon: <Truck className='w-10 h-10 text-blue-700' />, title: 'Livraison Rapide', description: 'Recevez vos achats chez vous en un temps record.' },
    { icon: <ShieldCheck className='w-10 h-10 text-blue-700' />, title: 'Prix Accessibles', description: 'Le meilleur rapport qualité-prix du marché.' },
  ];

  return (
    <div>
      <section className='relative bg-gray-800 text-white'>
        <img 
          src='https://storage.googleapis.com/dala-prod-public-storage/generated-images/1af8476e-0af4-463d-8991-206643b2ff03/tech-market-hero-ytnlvzt-1763565469853.webp' 
          alt='TechMarket Diop Hero Image' 
          className='absolute inset-0 w-full h-full object-cover opacity-40'
        />
        <div className='relative container mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-48 text-center'>
          <h1 className='text-4xl md:text-6xl font-extrabold tracking-tight'>TechMarket Diop</h1>
          <p className='mt-4 text-lg md:text-2xl text-gray-200 max-w-3xl mx-auto'>
            L'excellence en électronique et électroménager, à votre portée.
          </p>
        </div>
      </section>

      <section className='py-16 sm:py-20 bg-white'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-12 text-center'>
            {benefits.map((benefit) => (
              <div key={benefit.title} className='flex flex-col items-center'>
                <div className='bg-blue-100 p-4 rounded-full mb-4'>{benefit.icon}</div>
                <h3 className='text-xl font-bold text-gray-900 mb-2'>{benefit.title}</h3>
                <p className='text-gray-600'>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;