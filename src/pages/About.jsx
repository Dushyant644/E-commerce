import { motion } from 'framer-motion';
import { Diamond, ShieldCheck, Globe, Users } from 'lucide-react';

export default function About() {
  const stats = [
    { label: "Founded", value: "2024" },
    { label: "Boutiques", value: "12" },
    { label: "Countries", value: "34" },
    { label: "Artisans", value: "150+" },
  ];

  const values = [
    {
      icon: <Diamond className="w-8 h-8" />,
      title: "Uncompromising Quality",
      description: "We source only the rarest materials, ensuring every piece is an heirloom designed to transcend generations."
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Ethical Craftsmanship",
      description: "True luxury leaves no scar. Our supply chains are fully transparent, supporting local artisan communities globally."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Vision",
      description: "Drawing inspiration from the architectural marvels of Milan to the minimalist tranquility of Kyoto."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Bespoke Service",
      description: "Our relationship with clients goes beyond the transaction. We anticipate needs and exceed expectations."
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black z-0">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop" 
            alt="Fashion atelier" 
            className="w-full h-full object-cover opacity-40 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-bg via-transparent to-black/50"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
          >
            Redefining <span className="text-gradient">Elegance</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl font-light text-gray-300"
          >
            A legacy forged in the relentless pursuit of perfection.
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-6">Our Narrative</h2>
            <div className="w-16 h-1 bg-accent-cyan mb-8 rounded-full"></div>
            <div className="space-y-6 text-gray-400 font-light text-lg leading-relaxed">
              <p>
                Founded on the principle that true luxury is an experience rather than merely a possession, LUXURY began as a private atelier catering exclusively to discerning individuals who sought what could not simply be bought off a rack.
              </p>
              <p>
                Today, we have expanded our vision without compromising our ethos. Every garment, every timepiece, and every accessory is a testament to thousands of hours of obsessive engineering and artistic devotion.
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="h-48 rounded-2xl overflow-hidden glass mix-blend-luminosity hover:mix-blend-normal transition-all duration-500">
                <img src="https://images.unsplash.com/photo-1617265886362-e6129cb32d20?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover" alt="Detail 1" />
              </div>
              <div className="h-64 rounded-2xl overflow-hidden glass mix-blend-luminosity hover:mix-blend-normal transition-all duration-500">
                <img src="https://images.unsplash.com/photo-1588600878108-578307a3cc9d?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover" alt="Detail 2" />
              </div>
            </div>
            <div className="space-y-4 pt-12">
              <div className="h-64 rounded-2xl overflow-hidden glass mix-blend-luminosity hover:mix-blend-normal transition-all duration-500">
                <img src="https://images.unsplash.com/photo-1549497538-303791108f95?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover" alt="Detail 3" />
              </div>
              <div className="h-48 rounded-2xl overflow-hidden glass mix-blend-luminosity hover:mix-blend-normal transition-all duration-500">
                <img src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover" alt="Detail 4" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-16 border-y border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm uppercase tracking-widest text-accent-cyan font-semibold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-cyan/10 rounded-full blur-[150px] pointer-events-none"></div>
        
        <div className="text-center mb-16 relative z-10">
          <h2 className="text-4xl font-bold mb-4">The LUXURY Standard</h2>
          <p className="text-gray-400 font-light max-w-2xl mx-auto">Discover the pillars that elevate our house above the rest.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          {values.map((value, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass p-10 rounded-3xl group hover:bg-white/5 transition-colors border border-white/5"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 flex items-center justify-center text-accent-cyan mb-6 group-hover:scale-110 transition-transform">
                {value.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-white group-hover:text-accent-cyan transition-colors">{value.title}</h3>
              <p className="text-gray-400 font-light leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
