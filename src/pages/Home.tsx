import { motion } from 'motion/react';
import { ArrowRight, Globe, Zap, Video, BarChart, ChevronRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full"
    >
      {/* Hero Section */}
      <section className="relative pt-20 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Now accepting new clients globally
            </div>
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] tracking-tighter mb-8">
              WE BUILD <br />
              <span className="text-gradient">NEXT-GEN</span> <br />
              BRANDS.
            </h1>
            <p className="text-xl md:text-2xl text-text-muted max-w-2xl mb-10 font-light leading-relaxed">
              A top-tier creative marketing agency delivering digital dominance, 
              next-generation brand experiences, and cinematic media production.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/services" className="bg-primary text-black px-8 py-4 rounded-full font-semibold flex items-center gap-2 hover:bg-white transition-colors">
                Explore Our Services <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 px-6 border-t border-white/10 bg-surface/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div>
              <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-4">OUR EXPERTISE</h2>
              <p className="text-text-muted text-lg max-w-md">Comprehensive marketing solutions for high-potential companies.</p>
            </div>
            <Link to="/services" className="text-primary font-medium flex items-center gap-2 hover:gap-4 transition-all">
              All Services <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <BarChart className="w-8 h-8" />,
                title: "Digital Marketing",
                desc: "Data-driven social media campaigns that convert. We dominate algorithms and capture attention."
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Brand Marketing",
                desc: "Next-generation brand positioning using emerging technologies, AR/VR, and interactive web experiences."
              },
              {
                icon: <Video className="w-8 h-8" />,
                title: "Media Production",
                desc: "Cinematic video production, 3D motion graphics, and high-end commercial photography."
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group p-8 rounded-3xl bg-surface border border-white/5 hover:border-primary/50 transition-colors"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">{service.title}</h3>
                <p className="text-text-muted leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-6">
                GLOBAL <br />FOOTPRINT.
              </h2>
              <p className="text-xl text-text-muted mb-10 font-light">
                Trusted by high-potential companies across continents. We bring diverse cultural insights to global campaigns.
              </p>
              
              <div className="space-y-6">
                {[
                  { country: "United States", city: "New York / LA", stat: "Tech & Entertainment" },
                  { country: "Japan", city: "Tokyo", stat: "Innovation & Gaming" },
                  { country: "India", city: "Mumbai / Bangalore", stat: "Startups & Enterprise" }
                ].map((loc, i) => (
                  <div key={i} className="flex items-center justify-between p-6 rounded-2xl border border-white/10 hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">{loc.country}</h4>
                        <p className="text-sm text-text-muted">{loc.city}</p>
                      </div>
                    </div>
                    <div className="text-right hidden sm:block">
                      <span className="text-xs font-medium uppercase tracking-wider text-primary">{loc.stat}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative h-[600px] rounded-3xl overflow-hidden border border-white/10 bg-surface flex items-center justify-center">
              <div className="absolute inset-0 bg-grid opacity-30"></div>
              <div className="relative">
                <Globe className="w-64 h-64 text-white/5" strokeWidth={0.5} />
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }} 
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute top-1/3 left-1/4 w-4 h-4 bg-primary rounded-full shadow-[0_0_20px_rgba(255,184,0,0.5)]"
                />
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }} 
                  transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                  className="absolute top-1/4 right-1/4 w-4 h-4 bg-primary rounded-full shadow-[0_0_20px_rgba(255,184,0,0.5)]"
                />
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }} 
                  transition={{ repeat: Infinity, duration: 2, delay: 1 }}
                  className="absolute bottom-1/3 right-1/3 w-4 h-4 bg-primary rounded-full shadow-[0_0_20px_rgba(255,184,0,0.5)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-primary text-black text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-8">
            READY TO SCALE?
          </h2>
          <p className="text-xl md:text-2xl mb-10 font-medium opacity-80">
            Join our roster of high-growth companies dominating their markets.
          </p>
          <Link to="/contact" className="inline-block bg-black text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-white hover:text-black transition-colors">
            Contact Us Today
          </Link>
        </div>
      </section>
    </motion.div>
  );
}
