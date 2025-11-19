import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Catalogue from './pages/Catalogue';
import Contact from './pages/Contact';
import { Toaster } from 'sonner';

export default function App() {
  return (
    <div className='flex flex-col min-h-screen bg-white'>
      <Toaster richColors />
      <Header />
      <main className='flex-grow'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/catalogue' element={<Catalogue />} />
          <Route path='/a-propos' element={<About />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}