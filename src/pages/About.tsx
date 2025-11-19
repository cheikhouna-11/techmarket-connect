const About = () => {
  return (
    <div className='bg-white'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8 py-16'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
          <div>
            <h1 className='text-4xl font-extrabold text-gray-900 mb-4'>À Propos de TechMarket Diop</h1>
            <div className='space-y-4 text-gray-600 text-lg'>
                <p>
                    Fondé avec la vision de rendre la technologie accessible à tous, TechMarket Diop est votre partenaire de confiance pour tous vos besoins en électronique et électroménager. Nous nous engageons à fournir des produits de haute qualité à des prix compétitifs.
                </p>
                <p>
                    Notre mission est de simplifier votre vie avec des appareils modernes et fiables, tout en offrant un service client exceptionnel. Nous croyons en la construction de relations durables avec nos clients, basées sur la confiance et la satisfaction.
                </p>
                <p>
                    Notre objectif est de devenir le leader du marché au Sénégal et en Afrique de l'Ouest, en innovant constamment et en élargissant notre gamme de produits pour répondre à vos attentes.
                </p>
            </div>
          </div>
          <div>
            <img 
              src='https://storage.googleapis.com/dala-prod-public-storage/generated-images/1af8476e-0af4-463d-8991-206643b2ff03/about-us-image-malwfd8-1763565476616.webp' 
              alt='Équipe TechMarket Diop' 
              className='rounded-lg shadow-xl w-full h-auto object-cover' 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;