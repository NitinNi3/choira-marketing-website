import { motion } from 'motion/react';
import { Globe, Building } from 'lucide-react';

export default function Global() {
  const locations = [
    {
      region: "North America",
      offices: ["New York", "Los Angeles", "Toronto"],
      focus: "Tech, Entertainment, & Finance",
      stats: "45+ Active Clients"
    },
    {
      region: "Asia Pacific",
      offices: ["Tokyo", "Singapore", "Sydney"],
      focus: "Innovation, Gaming, & Web3",
      stats: "30+ Active Clients"
    },
    {
      region: "South Asia",
      offices: ["Mumbai", "Bangalore", "New Delhi"],
      focus: "Startups, Enterprise, & Media",
      stats: "60+ Active Clients"
    },
    {
      region: "Europe",
      offices: ["London", "Berlin", "Paris"],
      focus: "Fashion, Luxury, & Automotive",
      stats: "25+ Active Clients"
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full pt-20 pb-32 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 text-primary mb-8">
            <Globe className="w-10 h-10" />
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-6">
            WORLDWIDE <span className="text-gradient">REACH</span>
          </h1>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            We operate across timezones and cultures, bringing a truly global perspective to every campaign we craft.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {locations.map((loc, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-surface border border-white/5"
            >
              <h3 className="text-3xl font-display font-bold mb-6">{loc.region}</h3>
              
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-text-muted uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Building className="w-4 h-4" /> Offices
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {loc.offices.map((office, j) => (
                      <span key={j} className="px-4 py-2 rounded-full bg-white/5 text-sm font-medium">
                        {office}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                  <div>
                    <p className="text-sm text-text-muted uppercase tracking-wider mb-1">Industry Focus</p>
                    <p className="font-medium">{loc.focus}</p>
                  </div>
                  <div>
                    <p className="text-sm text-text-muted uppercase tracking-wider mb-1">Scale</p>
                    <p className="font-medium text-primary">{loc.stats}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="p-12 rounded-3xl bg-primary text-black text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Looking for a local partner?</h2>
          <p className="text-lg mb-8 opacity-80 max-w-2xl mx-auto">Our distributed teams are ready to collaborate wherever you are.</p>
          <button className="bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-black transition-colors">
            Find Your Nearest Office
          </button>
        </div>
      </div>
    </motion.div>
  );
}
