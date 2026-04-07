import { Link } from 'react-router-dom';
import { Sun, Moon, Github, Linkedin } from 'lucide-react';
import { motion } from 'motion/react';
import StarElement from './StarElement';
import DiscordIcon from './DiscordIcon';

interface NavbarProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  isAdmin?: boolean;
}

export default function Navbar({ theme, toggleTheme, isAdmin }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <Link to="/" className="flex items-center space-x-2 group">
            <span className="text-xl font-black tracking-tighter text-accent uppercase">
              ZAVERIYA
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {[
              { name: 'About', path: '#about' },
              { name: 'Work', path: '#projects' },
              { name: 'Experience', path: '#experience' },
              { name: 'Certificates', path: '#certificates' },
              { name: 'Ongoing', path: '#projects', filter: 'in-progress' },
              { name: 'Key Achievements', path: '#achievements' },
              { name: 'Contact', path: '#contact' },
              ...(isAdmin ? [{ name: 'Admin', path: '/admin', isRoute: true }] : []),
            ].map((item: any) => (
              <Link 
                key={item.name}
                to={item.isRoute ? item.path : (item.filter ? `/?filter=${item.filter}#projects` : `/${item.path}`)}
                onClick={(e) => {
                  if (!item.isRoute && item.path.startsWith('#')) {
                    const targetId = item.path.substring(1);
                    const element = document.getElementById(targetId);
                    if (element && window.location.pathname === '/') {
                      e.preventDefault();
                      element.scrollIntoView({ behavior: 'smooth' });
                      if (item.filter) {
                        const url = new URL(window.location.href);
                        url.searchParams.set('filter', item.filter);
                        window.history.pushState({}, '', url);
                        window.dispatchEvent(new PopStateEvent('popstate'));
                      }
                    }
                  }
                }}
                className={`group relative font-tech text-[10px] tracking-[0.2em] transition-all uppercase px-2 py-1 ${item.name === 'Admin' ? 'text-accent opacity-100' : 'opacity-60 hover:opacity-100 hover:text-accent'}`}
              >
                <span className="relative z-10">{item.name}</span>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-40 transition-opacity pointer-events-none">
                  <StarElement size={40} rotate={true} />
                </div>
              </Link>
            ))}
          </div>

          {/* Controls */}
            <div className="flex items-center space-y-0 space-x-4">
            <div className="hidden sm:flex items-center space-x-4 mr-4 border-r border-white/10 pr-4">
              <motion.a
                href="https://discord.com/users/xozaviii"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 10, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 text-accent hover:text-accent-secondary transition-colors group relative"
                aria-label="Discord"
              >
                <DiscordIcon size={16} className="relative z-10" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-40 transition-opacity pointer-events-none">
                  <StarElement size={30} rotate={true} />
                </div>
              </motion.a>
              <motion.a
                href="https://github.com/xozavii"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 10, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 text-accent hover:text-accent-secondary transition-colors group relative"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4 relative z-10" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-40 transition-opacity pointer-events-none">
                  <StarElement size={30} rotate={true} />
                </div>
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/zaveriya"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: -10, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 text-accent hover:text-accent-secondary transition-colors group relative"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4 relative z-10" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-40 transition-opacity pointer-events-none">
                  <StarElement size={30} rotate={true} />
                </div>
              </motion.a>
            </div>
            
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-accent/10 hover:bg-accent/20 border border-accent/20 transition-all group relative"
              aria-label="Toggle Theme"
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-40 transition-opacity pointer-events-none">
                <StarElement size={30} rotate={true} />
              </div>
              {theme === 'dark' ? <Sun className="w-4 h-4 text-accent" /> : <Moon className="w-4 h-4 text-accent" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
