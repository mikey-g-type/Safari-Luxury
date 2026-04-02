import { motion } from "motion/react";
import { 
  Home, 
  MapPin, 
  Compass, 
  ShieldCheck, 
  Users, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Linkedin,
  ChevronRight,
  Star,
  Camera,
  TrendingUp,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect } from "react";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-safari-green flex items-center justify-center rounded-sm">
            <span className="text-white font-serif text-xl font-bold">S</span>
          </div>
          <span className={`font-serif text-xl font-bold tracking-tight ${isScrolled ? "text-gray-900" : "text-white"}`}>
            Safari Luxury Estates
          </span>
        </div>

        {/* Desktop Menu */}
        <div className={`hidden md:flex items-center gap-8 font-sans text-sm font-medium ${isScrolled ? "text-gray-600" : "text-white/90"}`}>
          <a href="#properties" className="hover:text-gold transition-colors">Properties</a>
          <a href="#services" className="hover:text-gold transition-colors">Services</a>
          <a href="#about" className="hover:text-gold transition-colors">About Us</a>
          <a href="#contact" className="px-5 py-2.5 bg-gold text-white rounded-sm hover:bg-gold/90 transition-all">
            Inquire Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className={isScrolled ? "text-gray-900" : "text-white"} /> : <Menu className={isScrolled ? "text-gray-900" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white absolute top-full left-0 right-0 p-6 shadow-xl border-t border-gray-100"
        >
          <div className="flex flex-col gap-6 text-gray-800 font-medium">
            <a href="#properties" onClick={() => setIsMobileMenuOpen(false)}>Properties</a>
            <a href="#services" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>About Us</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-gold">Inquire Now</a>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1544124499-58912cbddaad?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Safari Lodge"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gold font-sans font-semibold tracking-[0.2em] uppercase text-sm mb-4 block"
        >
          The Gold Standard in Luxury Real Estate
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-white font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8"
        >
          Experience the Soul of <span className="italic text-gold">Kenya</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-white/80 font-sans text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Bespoke homes, exclusive safari lodges, and prime investment properties curated for the world's most discerning clients.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#properties" className="px-8 py-4 bg-gold text-white font-semibold rounded-sm hover:bg-gold/90 transition-all flex items-center justify-center gap-2 group">
            View Collections <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#contact" className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white font-semibold rounded-sm hover:bg-white/20 transition-all">
            Private Consultation
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
};

const PropertyCard = ({ image, title, location, price, type }: any) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group bg-white overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500"
    >
      <div className="relative h-72 overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-safari-green text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            {type}
          </span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="w-full py-2 bg-white text-gray-900 text-sm font-semibold rounded-sm">
            View Details
          </button>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-1 text-gold mb-2">
          <MapPin className="w-3 h-3" />
          <span className="text-[10px] uppercase tracking-widest font-bold">{location}</span>
        </div>
        <h3 className="font-serif text-xl font-bold text-gray-900 mb-2 group-hover:text-safari-green transition-colors">
          {title}
        </h3>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">
          An architectural masterpiece offering unparalleled views and absolute privacy.
        </p>
        <div className="flex justify-between items-center pt-4 border-t border-gray-50">
          <span className="text-safari-green font-serif font-bold text-lg">{price}</span>
          <div className="flex gap-3 text-gray-400">
            <span className="text-[10px] font-bold">4 BEDS</span>
            <span className="text-[10px] font-bold">5 BATHS</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Properties = () => {
  const properties = [
    {
      title: "The Mara Sanctuary Lodge",
      location: "Masai Mara, Kenya",
      price: "$4,500,000",
      type: "Safari Lodge",
      image: "https://images.unsplash.com/photo-1493246507139-91e8bef99c02?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Karen Heights Villa",
      location: "Karen, Nairobi",
      price: "$2,800,000",
      type: "Residential",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop"
    },
    {
      title: "Amboseli Vista Retreat",
      location: "Amboseli, Kenya",
      price: "$3,200,000",
      type: "Safari Lodge",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2068&auto=format&fit=crop"
    },
    {
      title: "Muthaiga Estate Manor",
      location: "Muthaiga, Nairobi",
      price: "$5,100,000",
      type: "Residential",
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2074&auto=format&fit=crop"
    },
    {
      title: "Laikipia Conservation Estate",
      location: "Laikipia, Kenya",
      price: "Price on Request",
      type: "Investment",
      image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=2071&auto=format&fit=crop"
    },
    {
      title: "Diani Beachfront Pavilion",
      location: "Diani, Kenya",
      price: "$1,950,000",
      type: "Vacation Home",
      image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section id="properties" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-gold font-sans font-bold tracking-widest uppercase text-xs mb-3 block">Curated Collection</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900">Featured Estates</h2>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-2 border border-gray-200 text-gray-600 hover:border-gold hover:text-gold transition-all text-sm font-medium">
              Nairobi
            </button>
            <button className="px-6 py-2 border border-gray-200 text-gray-600 hover:border-gold hover:text-gold transition-all text-sm font-medium">
              Safari Lodges
            </button>
            <button className="px-6 py-2 border border-gray-200 text-gray-600 hover:border-gold hover:text-gold transition-all text-sm font-medium">
              Coastal
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((prop, idx) => (
            <PropertyCard key={idx} {...prop} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="px-10 py-4 border-2 border-safari-green text-safari-green font-bold hover:bg-safari-green hover:text-white transition-all">
            Explore All Listings
          </button>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Home className="w-6 h-6" />,
      title: "Luxury Residential",
      desc: "Exclusive villas, mansions, and high-end apartments in Nairobi's most upscale neighborhoods."
    },
    {
      icon: <Compass className="w-6 h-6" />,
      title: "Safari Lodges & Retreats",
      desc: "Unique properties located within Kenya's top safari destinations like Masai Mara and Amboseli."
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "Property Management",
      desc: "Comprehensive maintenance, staffing, and concierge services for high-value properties."
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: "Virtual Tours",
      desc: "High-resolution 3D interactive listings for remote buyers seeking a seamless digital experience."
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Investment Consultation",
      desc: "Expert real estate advice and market insights for local and international investors."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Personalized Concierge",
      desc: "Bespoke services tailored to the unique lifestyle needs of our elite clientele."
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-gold font-sans font-bold tracking-widest uppercase text-xs mb-3 block">Our Expertise</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-6">Bespoke Real Estate Services</h2>
          <p className="text-gray-500 leading-relaxed">
            We provide an unmatched, seamless luxury property experience through personalized services and cutting-edge technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="p-8 border border-gray-50 hover:border-gold/20 hover:shadow-lg transition-all group"
            >
              <div className="w-14 h-14 bg-gray-50 flex items-center justify-center text-safari-green mb-6 group-hover:bg-gold group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-safari-green text-white overflow-hidden relative">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1523805081730-614449379e7d?q=80&w=2071&auto=format&fit=crop" 
                alt="Safari Luxury Estates Vision"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-gold p-8 max-w-xs hidden md:block">
              <p className="font-serif text-2xl font-bold leading-tight">
                "Redefining luxury real estate in the heart of Africa."
              </p>
            </div>
          </div>

          <div>
            <span className="text-gold font-sans font-bold tracking-widest uppercase text-xs mb-4 block">About Us</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 leading-tight">
              The Gold Standard in <br /> Luxury Real Estate
            </h2>
            <div className="space-y-6 text-white/80 leading-relaxed">
              <p>
                Safari Luxury Estates is a premier luxury real estate platform specializing in high-end properties in Nairobi and prime safari destinations across Kenya.
              </p>
              <p>
                We cater to discerning clients seeking bespoke homes, safari lodges, and investment properties that offer exclusivity, comfort, and unique experiences in Kenya’s most sought-after locations.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div>
                  <h4 className="text-gold font-serif text-3xl font-bold mb-2">15+</h4>
                  <p className="text-xs uppercase tracking-widest font-bold text-white/60">Years Experience</p>
                </div>
                <div>
                  <h4 className="text-gold font-serif text-3xl font-bold mb-2">200+</h4>
                  <p className="text-xs uppercase tracking-widest font-bold text-white/60">Premium Estates</p>
                </div>
                <div>
                  <h4 className="text-gold font-serif text-3xl font-bold mb-2">12</h4>
                  <p className="text-xs uppercase tracking-widest font-bold text-white/60">Safari Regions</p>
                </div>
                <div>
                  <h4 className="text-gold font-serif text-3xl font-bold mb-2">100%</h4>
                  <p className="text-xs uppercase tracking-widest font-bold text-white/60">Client Trust</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-gray-50 p-8 md:p-16 rounded-sm shadow-sm border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <span className="text-gold font-sans font-bold tracking-widest uppercase text-xs mb-4 block">Get In Touch</span>
              <h2 className="font-serif text-4xl font-bold text-gray-900 mb-6">Begin Your Journey</h2>
              <p className="text-gray-500 mb-10 leading-relaxed">
                Whether you're looking for a permanent residence or a seasonal retreat, our team of experts is ready to assist you in finding the perfect property.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white shadow-sm flex items-center justify-center text-gold rounded-full">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Headquarters</h5>
                    <p className="text-gray-500 text-sm">Westlands, Nairobi, Kenya</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white shadow-sm flex items-center justify-center text-gold rounded-full">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Phone</h5>
                    <p className="text-gray-500 text-sm">+254 700 000 000</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white shadow-sm flex items-center justify-center text-gold rounded-full">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Email</h5>
                    <p className="text-gray-500 text-sm">concierge@safariestates.com</p>
                  </div>
                </div>
              </div>
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                  <input type="text" className="w-full bg-white border border-gray-200 px-4 py-3 focus:border-gold outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Email Address</label>
                  <input type="email" className="w-full bg-white border border-gray-200 px-4 py-3 focus:border-gold outline-none transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Interest</label>
                <select className="w-full bg-white border border-gray-200 px-4 py-3 focus:border-gold outline-none transition-colors">
                  <option>Luxury Residential</option>
                  <option>Safari Lodges</option>
                  <option>Investment Consultation</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Message</label>
                <textarea rows={4} className="w-full bg-white border border-gray-200 px-4 py-3 focus:border-gold outline-none transition-colors" placeholder="Tell us about your requirements..."></textarea>
              </div>
              <button className="w-full py-4 bg-safari-green text-white font-bold hover:bg-safari-green/90 transition-all uppercase tracking-widest text-sm">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-gold flex items-center justify-center rounded-sm">
                <span className="text-white font-serif text-lg font-bold">S</span>
              </div>
              <span className="font-serif text-lg font-bold tracking-tight">
                Safari Luxury Estates
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-8">
              Redefining the luxury real estate experience in Kenya through exclusivity, trust, and innovation.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center hover:bg-gold transition-colors rounded-full">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center hover:bg-gold transition-colors rounded-full">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center hover:bg-gold transition-colors rounded-full">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><a href="#properties" className="hover:text-gold transition-colors">Featured Properties</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Our Services</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">About the Brand</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Investment Insights</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold mb-6">Locations</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li>Nairobi (Muthaiga, Karen, Runda)</li>
              <li>Masai Mara</li>
              <li>Amboseli</li>
              <li>Laikipia</li>
              <li>Diani Beach</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold mb-6">Newsletter</h4>
            <p className="text-white/50 text-sm mb-6">Subscribe to receive exclusive off-market listings and market updates.</p>
            <div className="flex">
              <input type="email" placeholder="Email Address" className="bg-white/5 border border-white/10 px-4 py-2 outline-none focus:border-gold flex-grow text-sm" />
              <button className="bg-gold px-4 py-2 text-white hover:bg-gold/90 transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/30 text-xs">
            © 2026 Safari Luxury Estates. All rights reserved.
          </p>
          <div className="flex gap-8 text-white/30 text-xs">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="font-sans text-gray-900 selection:bg-gold selection:text-white">
      <Navbar />
      <Hero />
      <Properties />
      <Services />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
