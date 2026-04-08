import { Link, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="min-h-screen bg-background text-text selection:bg-primary selection:text-black flex flex-col">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-2xl font-display font-bold tracking-tighter lowercase">
            <img src="https://choira.io/choira-O.png" alt="Choira Logo" className="w-8 h-8 object-contain" />
            Choira
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-text-muted">
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <Link to="/global" className="hover:text-white transition-colors">Global</Link>
          </div>
          <Link to="/contact" className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-primary transition-colors">
            Start Project
          </Link>
        </div>
      </nav>
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <footer className="py-12 px-6 border-t border-white/10 text-center text-text-muted text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 font-display font-bold text-white text-xl lowercase">
            <img src="https://choira.io/choira-O.png" alt="Choira Logo" className="w-6 h-6 object-contain grayscale opacity-80" />
            Choira
          </div>
          <p>&copy; {new Date().getFullYear()} choira.io. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="https://in.linkedin.com/company/choira" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="https://www.instagram.com/choiramusic/" className="hover:text-white transition-colors">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
