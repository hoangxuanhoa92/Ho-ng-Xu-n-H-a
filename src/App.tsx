import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Calendar, 
  Users, 
  Search, 
  Menu, 
  X, 
  ArrowRight, 
  ChevronRight, 
  Star,
  Globe,
  Compass,
  ShieldCheck,
  PhoneCall
} from 'lucide-react';

const destinations = [
  {
    id: 1,
    title: "Aman Tokyo",
    location: "Tokyo, Japan",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=1200",
    price: "$1,800",
    rating: 4.9
  },
  {
    id: 2,
    title: "Soneva Jani",
    location: "Noonu Atoll, Maldives",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=1200",
    price: "$3,200",
    rating: 5.0
  },
  {
    id: 3,
    title: "Amangiri",
    location: "Canyon Point, Utah",
    image: "https://images.unsplash.com/photo-1509233725247-49e657c54213?auto=format&fit=crop&q=80&w=1200",
    price: "$2,400",
    rating: 4.8
  }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-white selection:text-black">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-serif tracking-widest uppercase"
          >
            LuxeTravel
          </motion.div>

          <div className="hidden md:flex items-center space-x-12">
            {['Destinations', 'Experiences', 'Concierge', 'About'].map((item) => (
              <motion.a
                key={item}
                href="#"
                whileHover={{ y: -2 }}
                className="text-xs uppercase tracking-[0.2em] font-medium opacity-60 hover:opacity-100 transition-opacity"
              >
                {item}
              </motion.a>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 border border-white/30 rounded-full text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-colors"
            >
              Inquiry
            </motion.button>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[60] bg-black p-8 flex flex-col"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMenuOpen(false)}>
                <X className="w-8 h-8" />
              </button>
            </div>
            <div className="flex-1 flex flex-col justify-center space-y-8">
              {['Destinations', 'Experiences', 'Concierge', 'About'].map((item) => (
                <a key={item} href="#" className="text-4xl font-serif italic" onClick={() => setIsMenuOpen(false)}>
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "linear" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />
        </motion.div>

        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <span className="text-xs uppercase tracking-[0.5em] font-medium opacity-70 block mb-6">
              Redefining the art of travel
            </span>
            <h1 className="text-6xl md:text-9xl font-serif italic mb-12 leading-tight">
              Beyond <br /> 
              <span className="not-italic font-sans font-light tracking-tighter">Boundaries</span>
            </h1>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-white text-black rounded-full text-sm uppercase tracking-widest font-semibold flex items-center gap-3"
              >
                Explore Destinations <ArrowRight className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 border border-white/30 rounded-full text-sm uppercase tracking-widest font-semibold backdrop-blur-sm"
              >
                Personal Concierge
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40"
        >
          <div className="w-[1px] h-12 bg-white" />
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        </motion.div>
      </section>

      {/* Search Bar */}
      <section className="relative z-20 -mt-16 max-w-5xl mx-auto px-6">
        <div className="glass rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 shadow-2xl">
          <div className="flex-1 w-full">
            <label className="text-[10px] uppercase tracking-widest opacity-50 mb-2 block">Where to?</label>
            <div className="flex items-center gap-3 border-b border-white/20 pb-2">
              <MapPin className="w-5 h-5 opacity-50" />
              <input type="text" placeholder="Search destinations..." className="bg-transparent border-none outline-none w-full placeholder:opacity-30" />
            </div>
          </div>
          <div className="w-full md:w-auto">
            <label className="text-[10px] uppercase tracking-widest opacity-50 mb-2 block">When?</label>
            <div className="flex items-center gap-3 border-b border-white/20 pb-2">
              <Calendar className="w-5 h-5 opacity-50" />
              <span className="opacity-30">Select dates</span>
            </div>
          </div>
          <div className="w-full md:w-auto">
            <label className="text-[10px] uppercase tracking-widest opacity-50 mb-2 block">Guests</label>
            <div className="flex items-center gap-3 border-b border-white/20 pb-2">
              <Users className="w-5 h-5 opacity-50" />
              <span className="opacity-30">2 Guests</span>
            </div>
          </div>
          <button className="w-full md:w-auto p-4 bg-white text-black rounded-2xl hover:bg-opacity-90 transition-all">
            <Search className="w-6 h-6" />
          </button>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] opacity-50 block mb-4">Curated Selection</span>
            <h2 className="text-5xl md:text-7xl font-serif italic">The World's Finest</h2>
          </div>
          <button className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity pb-2 border-b border-white/20">
            View All Destinations <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {destinations.map((dest, idx) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl mb-6">
                <img 
                  src={dest.image} 
                  alt={dest.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 right-6 glass px-3 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3 fill-white" />
                  <span className="text-[10px] font-bold">{dest.rating}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-serif mb-1">{dest.title}</h3>
                  <p className="text-xs uppercase tracking-widest opacity-50">{dest.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-light">{dest.price}</p>
                  <p className="text-[10px] uppercase tracking-widest opacity-30">per night</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Concierge Section */}
      <section className="py-32 bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-l from-black to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200" 
            alt="Concierge" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.3em] opacity-50 block mb-6">Bespoke Service</span>
            <h2 className="text-5xl md:text-7xl font-serif italic mb-8">Your Personal <br /> Travel Architect</h2>
            <p className="text-lg opacity-60 mb-12 leading-relaxed font-light">
              Our dedicated concierge team crafts every detail of your journey, from private jet charters to exclusive access at the world's most sought-after events.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="p-3 glass rounded-2xl">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">Global Network</h4>
                  <p className="text-sm opacity-50">Access to 1,500+ luxury properties worldwide.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 glass rounded-2xl">
                  <Compass className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">Custom Itineraries</h4>
                  <p className="text-sm opacity-50">Fully personalized journeys tailored to your taste.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 glass rounded-2xl">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">VIP Security</h4>
                  <p className="text-sm opacity-50">Discreet protection and secure transport services.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 glass rounded-2xl">
                  <PhoneCall className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">24/7 Support</h4>
                  <p className="text-sm opacity-50">Always available, wherever you are in the world.</p>
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ x: 10 }}
              className="flex items-center gap-4 text-sm uppercase tracking-widest font-bold group"
            >
              Speak with a Consultant <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
            <div className="col-span-1 md:col-span-2">
              <div className="text-3xl font-serif tracking-widest uppercase mb-8">LuxeTravel</div>
              <p className="text-lg opacity-40 max-w-sm font-light">
                Crafting extraordinary journeys for the world's most discerning travelers since 2010.
              </p>
            </div>
            <div>
              <h5 className="text-[10px] uppercase tracking-[0.3em] opacity-30 mb-8">Navigation</h5>
              <ul className="space-y-4">
                {['Destinations', 'Experiences', 'Concierge', 'About Us', 'Contact'].map(item => (
                  <li key={item}>
                    <a href="#" className="text-sm opacity-60 hover:opacity-100 transition-opacity">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="text-[10px] uppercase tracking-[0.3em] opacity-30 mb-8">Newsletter</h5>
              <p className="text-sm opacity-50 mb-6">Receive curated travel inspiration.</p>
              <div className="flex border-b border-white/20 pb-2">
                <input type="email" placeholder="Email Address" className="bg-transparent border-none outline-none w-full text-sm" />
                <button><ChevronRight className="w-5 h-5" /></button>
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5">
            <p className="text-[10px] uppercase tracking-widest opacity-30">© 2026 LuxeTravel. All rights reserved.</p>
            <div className="flex gap-8">
              {['Privacy Policy', 'Terms of Service', 'Cookies'].map(item => (
                <a key={item} href="#" className="text-[10px] uppercase tracking-widest opacity-30 hover:opacity-100 transition-opacity">{item}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

