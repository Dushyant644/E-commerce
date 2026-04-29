import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import Button from '../components/Button';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      e.target.reset();
      setTimeout(() => setIsSuccess(false), 5000);
    }, 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-28 pb-24 min-h-screen relative overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent-purple/10 rounded-full blur-[150px] pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Get in Touch</h1>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full"></div>
          <p className="mt-6 text-gray-400 font-light max-w-2xl text-lg">
            Whether you have a question about our collections, need assistance with your order, or simply wish to request a private showing, our concierge team is at your disposal.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info Section */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-10"
          >
            <div className="glass p-8 rounded-3xl border border-white/5 space-y-8">
              <h3 className="text-2xl font-semibold mb-6">Concierge Services</h3>
              
              <div className="flex items-start space-x-6 group">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-accent-cyan group-hover:scale-110 transition-transform flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-white mb-1">Direct Line</h4>
                  <p className="text-gray-400 font-light leading-relaxed">
                    +1 (800) LUX-UREE<br />
                    Mon-Fri, 9am - 8pm EST
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-accent-cyan group-hover:scale-110 transition-transform flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-white mb-1">Electronic Mail</h4>
                  <p className="text-gray-400 font-light leading-relaxed">
                    concierge@luxury.com<br />
                    Response within 4 hours
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-accent-cyan group-hover:scale-110 transition-transform flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-white mb-1">Flagship Boutique</h4>
                  <p className="text-gray-400 font-light leading-relaxed">
                    742 Evergreen Terrace,<br />
                    New York, NY 10022<br />
                    Visits by appointment only.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Optional Map Visual Placeholder */}
            <div className="w-full h-64 rounded-3xl overflow-hidden glass border border-white/5 relative group">
              <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
              <img src="https://images.unsplash.com/photo-1522083111817-fbbc06ba39e3?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-60 mix-blend-screen" alt="Boutique Location" />
            </div>
          </motion.div>

          {/* Contact Form Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="glass p-8 md:p-10 rounded-3xl border border-white/10 relative overflow-hidden h-full">
              <h3 className="text-2xl font-semibold mb-8">Send an Inquiry</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6 flex flex-col h-[calc(100%-4rem)]">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-400 tracking-wider uppercase">Full Name</label>
                  <input 
                    type="text" 
                    id="name"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-accent-cyan transition-colors focus:bg-white/10 shadow-inner"
                    placeholder="Alexander Vance"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-400 tracking-wider uppercase">Email Address</label>
                  <input 
                    type="email" 
                    id="email"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-accent-cyan transition-colors focus:bg-white/10 shadow-inner"
                    placeholder="alexander@vanguard.com"
                  />
                </div>

                <div className="space-y-2 flex-grow">
                  <label htmlFor="message" className="text-sm font-medium text-gray-400 tracking-wider uppercase">Your Message</label>
                  <textarea 
                    id="message"
                    required
                    rows={6}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-accent-cyan transition-colors focus:bg-white/10 shadow-inner resize-none"
                    placeholder="How may we assist you today?"
                  ></textarea>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 text-black font-semibold rounded-xl flex items-center justify-center space-x-2 transition-all duration-300 ${
                      isSubmitting 
                        ? 'bg-gray-500 cursor-not-allowed' 
                        : isSuccess
                          ? 'bg-green-400'
                          : 'bg-gradient-to-r from-accent-cyan to-accent-purple hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] transform hover:-translate-y-1'
                    }`}
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
                    ) : isSuccess ? (
                      <span>Message Sent Successfully</span>
                    ) : (
                      <>
                        <span>Transmit Message</span>
                        <Send className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
}
