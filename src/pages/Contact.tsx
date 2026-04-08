import { motion } from 'motion/react';
import { Send, Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full pt-20 pb-32 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-6">
              LET'S <span className="text-gradient">TALK</span>
            </h1>
            <p className="text-xl text-text-muted mb-12">
              Ready to transform your brand? Fill out the form and our team will get back to you within 24 hours.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Email Us</h4>
                  <p className="text-text-muted">hello@choira.agency</p>
                  <p className="text-text-muted">careers@choira.agency</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Call Us</h4>
                  <p className="text-text-muted">+1 (555) 123-4567 (US)</p>
                  <p className="text-text-muted">+44 20 7123 4567 (UK)</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">HQ</h4>
                  <p className="text-text-muted">6027, SINE, Rahul Bajaj Technology Innovation Centre<br />IIT, Powai, Mumbai,<br />Mumbai, Maharashtra 400076</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-surface p-8 md:p-12 rounded-3xl border border-white/5">
            <h3 className="text-2xl font-display font-bold mb-8">Start a Project</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-muted">First Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-muted">Last Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Doe" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-muted">Work Email</label>
                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="john@company.com" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-muted">Company Size</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors appearance-none">
                  <option value="" className="bg-surface">Select size...</option>
                  <option value="1-10" className="bg-surface">1-10 employees</option>
                  <option value="11-50" className="bg-surface">11-50 employees</option>
                  <option value="51-200" className="bg-surface">51-200 employees</option>
                  <option value="201+" className="bg-surface">201+ employees</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-muted">Project Details</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Tell us about your goals..."></textarea>
              </div>
              
              <button className="w-full bg-primary text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-white transition-colors">
                Send Message <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
