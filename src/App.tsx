import { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Expertise from './components/Expertise';
import AboutMe from './components/AboutMe';
import ExperienceSection from './components/Experience';
import Admin from './components/Admin';
import SmoothScroll from './components/SmoothScroll';
import MouseFollower from './components/MouseFollower';
import FlowBackground from './components/FlowBackground';
import Loader from './components/Loader';
import { INITIAL_PROJECTS, INITIAL_CERTIFICATES, INITIAL_EXPERIENCES, SKILLS } from './constants';
import { motion, AnimatePresence } from 'motion/react';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { collection, onSnapshot, query, orderBy, doc, getDoc } from 'firebase/firestore';
import { Project, Certificate, UserProfile, Skill, Experience } from './types';
import firebaseConfig from '@/firebase-applet-config.json';

const ADMIN_EMAIL = 'zxllwork@gmail.com';
const SECONDARY_ADMIN_EMAIL = 'zaveriya.edu@gmail.com';

function HomePage({ projects, certificates, experiences, skills, isAdmin }: { projects: Project[], certificates: Certificate[], experiences: Experience[], skills: Skill[], isAdmin?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero isAdmin={isAdmin} />
      <AboutMe />
      <Projects projects={projects} />
      <ExperienceSection experiences={experiences} />
      <Expertise skills={skills} />
      <Achievements />
      <Certificates certificates={certificates} />
      <Contact />
    </motion.div>
  );
}

function ProjectsPage({ projects }: { projects: Project[] }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      <Projects projects={projects} />
    </motion.div>
  );
}

function CertificatesPage({ certificates }: { certificates: Certificate[] }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      <Certificates certificates={certificates} />
    </motion.div>
  );
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as 'dark' | 'light') || 'light';
  });

  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [certificates, setCertificates] = useState<Certificate[]>(INITIAL_CERTIFICATES);
  const [experiences, setExperiences] = useState<Experience[]>(INITIAL_EXPERIENCES);
  const [loading, setLoading] = useState(true);

  const isFirebaseConfigured = firebaseConfig.apiKey !== 'PLACEHOLDER';

  const isAdmin = user?.email === ADMIN_EMAIL || user?.email === SECONDARY_ADMIN_EMAIL || userProfile?.role === 'admin';

  useEffect(() => {
    if (!isFirebaseConfigured) return;

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        if (userDoc.exists()) {
          setUserProfile({ id: userDoc.id, ...userDoc.data() } as UserProfile);
        }
      } else {
        setUserProfile(null);
      }
    });

    const qProjects = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
    const unsubProjects = onSnapshot(qProjects, (snapshot) => {
      if (!snapshot.empty) {
        setProjects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project)));
      }
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'projects'));

    const qCerts = query(collection(db, 'certificates'), orderBy('createdAt', 'desc'));
    const unsubCerts = onSnapshot(qCerts, (snapshot) => {
      if (!snapshot.empty) {
        setCertificates(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Certificate)));
      }
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'certificates'));

    const qExp = query(collection(db, 'experiences'), orderBy('createdAt', 'desc'));
    const unsubExp = onSnapshot(qExp, (snapshot) => {
      if (!snapshot.empty) {
        setExperiences(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Experience)));
      }
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'experiences'));

    return () => {
      unsubscribe();
      unsubProjects();
      unsubCerts();
      unsubExp();
    };
  }, [isFirebaseConfigured]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <Router>
      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="loader" />
        ) : (
          <SmoothScroll>
            <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-accent/30 selection:text-accent overflow-hidden transition-colors duration-500">
              <FlowBackground />
              <MouseFollower />
              <div className="noise-overlay" />
              <Navbar theme={theme} toggleTheme={toggleTheme} isAdmin={isAdmin} />
              <main className="relative z-10">
                <AnimatePresence mode="wait">
                  <Routes>
                    <Route path="/" element={<HomePage projects={projects} certificates={certificates} experiences={experiences} skills={SKILLS} isAdmin={isAdmin} />} />
                    <Route path="/projects" element={<ProjectsPage projects={projects} />} />
                    <Route path="/certificates" element={<CertificatesPage certificates={certificates} />} />
                    <Route path="/admin" element={<Admin />} />
                  </Routes>
                </AnimatePresence>
              </main>
              
              <footer className="relative z-10 py-24 border-t border-[var(--glass-border)] bg-[var(--bg-primary)]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex flex-col md:flex-row items-center justify-between space-y-8 md:space-y-0">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-full flex items-center justify-center font-tech text-xs">ZV</div>
                      <div className="text-left">
                        <div className="font-tech text-[10px] tracking-[0.2em] opacity-40 text-accent">CORE_SYSTEM</div>
                        <div className="font-mono text-xs opacity-80 text-accent">ZAVERIYA_V3.1.0</div>
                      </div>
                    </div>
                    <p className="opacity-20 text-[10px] font-tech tracking-[0.4em] uppercase">
                      &copy; {new Date().getFullYear()} ALL SYSTEMS OPERATIONAL.
                    </p>
                    <div className="flex space-x-8 font-tech text-[10px] tracking-[0.2em] opacity-40">
                      <a href="https://tryhackme.com/p/zaveriya" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">TRYHACKME</a>
                      <a href="https://discord.com/users/xozaviii" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">DISCORD</a>
                      <a href="https://github.com/xozavii" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">GITHUB</a>
                      <a href="https://linkedin.com/in/zaveriya" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">LINKEDIN</a>
                      <a href="https://twitter.com/xozavii" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">TWITTER</a>
                      {isAdmin && (
                        <Link to="/admin" className="hover:text-accent transition-colors text-accent/60">ADMIN</Link>
                      )}
                    </div>
                  </div>
                </div>
              </footer>
            </div>
          </SmoothScroll>
        )}
      </AnimatePresence>
    </Router>
  );
}
