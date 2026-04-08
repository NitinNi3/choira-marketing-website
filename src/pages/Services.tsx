import { motion } from 'motion/react';
import { BarChart, Zap, Video, Smartphone, Megaphone, Palette } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <BarChart className="w-8 h-8" />,
      title: "Digital Marketing",
      desc: "Data-driven social media campaigns that convert. We dominate algorithms and capture attention.",
      features: ["SEO & SEM", "Social Media Management", "Performance Marketing", "Analytics & Reporting"]
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Brand Marketing",
      desc: "Next-generation brand positioning using emerging technologies, AR/VR, and interactive web experiences.",
      features: ["Brand Strategy", "Identity Design", "Experiential Marketing", "Web3 Integrations"]
    },
    {
      icon: <Video className="w-8 h-8" />,
      title: "Media Production",
      desc: "Cinematic video production, 3D motion graphics, and high-end commercial photography.",
      features: ["Commercial Video", "3D Animation", "Product Photography", "Audio Production"]
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "App Development",
      desc: "Native and cross-platform mobile applications designed for engagement and retention.",
      features: ["iOS & Android", "UI/UX Design", "Prototyping", "App Store Optimization"]
    },
    {
      icon: <Megaphone className="w-8 h-8" />,
      title: "Influencer Campaigns",
      desc: "Strategic partnerships with global creators to amplify your message authentically.",
      features: ["Creator Sourcing", "Campaign Management", "Contract Negotiation", "ROI Tracking"]
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Creative Direction",
      desc: "Visionary oversight for your brand's visual and narrative output across all channels.",
      features: ["Art Direction", "Copywriting", "Campaign Concepting", "Style Guides"]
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
        <div className="mb-20">
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-6">
            OUR <span className="text-gradient">SERVICES</span>
          </h1>
          <p className="text-xl text-text-muted max-w-2xl">
            We provide end-to-end creative and marketing solutions designed to elevate your brand and drive measurable growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-surface border border-white/5 hover:border-primary/50 transition-colors flex flex-col h-full"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-primary mb-8">
                {service.icon}
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">{service.title}</h3>
              <p className="text-text-muted leading-relaxed mb-8 flex-grow">{service.desc}</p>
              <ul className="space-y-3">
                {service.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
