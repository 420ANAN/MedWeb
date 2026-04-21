import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link to="/" className="group">
          <h1 className="text-xl font-bold text-slate-900 md:text-2xl group-hover:text-green-600 transition-colors">
            Dr. Neelum Gupta
          </h1>
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">
            Nutritionist & Lifestyle Consultant
          </p>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {['services', 'about', 'testimonials', 'gallery', 'contact'].map((item) => (
            <a 
              key={item}
              href={`#${item}`} 
              className="text-sm font-semibold text-slate-600 hover:text-green-600 transition-colors capitalize"
            >
              {item}
            </a>
          ))}
        </nav>

        <Link
          to="/appointment"
          className="rounded-full bg-green-600 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-green-700 hover:shadow-lg active:scale-95"
        >
          Book Now
        </Link>
      </div>
    </header>
  );
}
