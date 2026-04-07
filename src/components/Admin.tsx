import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  X, 
  LogIn, 
  LogOut, 
  Briefcase, 
  Award, 
  ExternalLink, 
  Github,
  LayoutDashboard,
  ShieldCheck,
  AlertCircle,
  Loader2,
  Users,
  UserPlus,
  Phone,
  CheckCircle2,
  Mail,
  Send,
  Activity
} from 'lucide-react';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import { 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged, 
  User as FirebaseUser,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult
} from 'firebase/auth';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  onSnapshot, 
  query, 
  orderBy,
  getDoc,
  setDoc,
  Timestamp
} from 'firebase/firestore';
import { Project, Certificate, UserProfile, Message, Experience } from '../types';
import firebaseConfig from '@/firebase-applet-config.json';

const ADMIN_EMAILS = ['zxllwork@gmail.com', 'zaveriya.edu@gmail.com'];

export default function Admin() {
  const isFirebaseConfigured = firebaseConfig.apiKey !== 'PLACEHOLDER';
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [activeTab, setActiveTab] = useState<'projects' | 'certificates' | 'experiences' | 'users' | 'messages'>('projects');
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Phone Auth States
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [authMethod, setAuthMethod] = useState<'google' | 'phone' | null>(null);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);

  // Form states
  const [projectForm, setProjectForm] = useState<Partial<Project>>({
    title: '',
    description: '',
    technologies: [],
    imageUrl: '',
    githubUrl: '',
    liveUrl: '',
    category: '',
  });

  const [certForm, setCertForm] = useState<Partial<Certificate>>({
    title: '',
    issuer: '',
    date: '',
    imageUrl: '',
    link: '',
  });

  const [expForm, setExpForm] = useState<Partial<Experience>>({
    role: '',
    company: '',
    period: '',
    location: '',
    description: '',
    type: 'Internship',
    link: '',
  });

  const isAdmin = user?.email ? ADMIN_EMAILS.includes(user.email) : userProfile?.role === 'admin';

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setLoading(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        // Check/Create user profile
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        const userDoc = await getDoc(userDocRef);
        
        if (!userDoc.exists()) {
          const newProfile: UserProfile = {
            id: firebaseUser.uid,
            email: firebaseUser.email || firebaseUser.phoneNumber || '',
            role: (firebaseUser.email && ADMIN_EMAILS.includes(firebaseUser.email)) || firebaseUser.phoneNumber === '+919880844659' ? 'admin' : 'user',
            displayName: firebaseUser.displayName || '',
            photoURL: firebaseUser.photoURL || '',
            createdAt: Date.now()
          };
          await setDoc(userDocRef, newProfile);
          setUserProfile(newProfile);
        } else {
          setUserProfile({ id: userDoc.id, ...userDoc.data() } as UserProfile);
        }
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [isFirebaseConfigured]);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    if (!isAdmin) return;

    const qProjects = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
    const unsubProjects = onSnapshot(qProjects, (snapshot) => {
      setProjects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project)));
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'projects'));

    const qCerts = query(collection(db, 'certificates'), orderBy('createdAt', 'desc'));
    const unsubCerts = onSnapshot(qCerts, (snapshot) => {
      setCertificates(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Certificate)));
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'certificates'));

    const qUsers = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
    const unsubUsers = onSnapshot(qUsers, (snapshot) => {
      setAllUsers(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as UserProfile)));
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'users'));

    const qMessages = query(collection(db, 'messages'), orderBy('createdAt', 'desc'));
    const unsubMessages = onSnapshot(qMessages, (snapshot) => {
      setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Message)));
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'messages'));

    const qExp = query(collection(db, 'experiences'), orderBy('createdAt', 'desc'));
    const unsubExp = onSnapshot(qExp, (snapshot) => {
      setExperiences(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Experience)));
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'experiences'));

    return () => {
      unsubProjects();
      unsubCerts();
      unsubUsers();
      unsubMessages();
      unsubExp();
    };
  }, [user, userProfile]);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error(err);
      setError('Login failed. Please try again.');
    }
  };

  const setupRecaptcha = () => {
    if (!(window as any).recaptchaVerifier) {
      (window as any).recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        size: 'invisible',
        callback: () => {
          console.log('Recaptcha resolved');
        }
      });
    }
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSendingOtp(true);
    
    try {
      setupRecaptcha();
      const appVerifier = (window as any).recaptchaVerifier;
      const formattedPhone = phoneNumber.startsWith('+') ? phoneNumber : `+91${phoneNumber}`;
      const confirmation = await signInWithPhoneNumber(auth, formattedPhone, appVerifier);
      setConfirmationResult(confirmation);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to send OTP. Check phone number format.');
      if ((window as any).recaptchaVerifier) {
        (window as any).recaptchaVerifier.clear();
        (window as any).recaptchaVerifier = null;
      }
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsVerifyingOtp(true);

    try {
      if (!confirmationResult) throw new Error('No confirmation result found');
      await confirmationResult.confirm(otp);
    } catch (err: any) {
      console.error(err);
      setError('Invalid OTP. Please try again.');
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setConfirmationResult(null);
      setAuthMethod(null);
      setPhoneNumber('');
      setOtp('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateUserRole = async (userId: string, newRole: 'admin' | 'user') => {
    if (!isAdmin) return;
    try {
      await updateDoc(doc(db, 'users', userId), { role: newRole });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${userId}`);
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    setError(null);

    try {
      const newProject = {
        ...projectForm,
        createdAt: Date.now(),
      };
      await addDoc(collection(db, 'projects'), newProject);
      setIsAdding(false);
      setProjectForm({
        title: '',
        description: '',
        technologies: [],
        imageUrl: '',
        githubUrl: '',
        liveUrl: '',
        category: '',
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'projects');
    }
  };

  const handleUpdateProject = async (id: string) => {
    if (!isAdmin) return;
    try {
      await updateDoc(doc(db, 'projects', id), projectForm);
      setIsEditing(null);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `projects/${id}`);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!isAdmin) return;
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
      await deleteDoc(doc(db, 'projects', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `projects/${id}`);
    }
  };

  const handleAddCert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    try {
      const newCert = {
        ...certForm,
        createdAt: Date.now(),
      };
      await addDoc(collection(db, 'certificates'), newCert);
      setIsAdding(false);
      setCertForm({
        title: '',
        issuer: '',
        date: '',
        imageUrl: '',
        link: '',
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'certificates');
    }
  };

  const handleUpdateCert = async (id: string) => {
    if (!isAdmin) return;
    try {
      await updateDoc(doc(db, 'certificates', id), certForm);
      setIsEditing(null);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `certificates/${id}`);
    }
  };

  const handleDeleteCert = async (id: string) => {
    if (!isAdmin) return;
    if (!confirm('Are you sure you want to delete this certificate?')) return;
    try {
      await deleteDoc(doc(db, 'certificates', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `certificates/${id}`);
    }
  };

  const handleAddExp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    try {
      const newExp = {
        ...expForm,
        createdAt: Date.now(),
      };
      await addDoc(collection(db, 'experiences'), newExp);
      setIsAdding(false);
      setExpForm({
        role: '',
        company: '',
        period: '',
        location: '',
        description: '',
        type: 'Internship',
        link: '',
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'experiences');
    }
  };

  const handleUpdateExp = async (id: string) => {
    if (!isAdmin) return;
    try {
      await updateDoc(doc(db, 'experiences', id), expForm);
      setIsEditing(null);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `experiences/${id}`);
    }
  };

  const handleDeleteExp = async (id: string) => {
    if (!isAdmin) return;
    if (!confirm('Are you sure you want to delete this experience?')) return;
    try {
      await deleteDoc(doc(db, 'experiences', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `experiences/${id}`);
    }
  };

  const handleDeleteMessage = async (id: string) => {
    if (!isAdmin) return;
    if (!confirm('Are you sure you want to delete this message?')) return;
    try {
      await deleteDoc(doc(db, 'messages', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `messages/${id}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)]">
        <Loader2 className="w-8 h-8 animate-spin text-[var(--accent-primary)]" />
      </div>
    );
  }

  if (!isFirebaseConfigured) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)] p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-12 max-w-md w-full text-center"
        >
          <div className="w-20 h-20 bg-[var(--accent-primary)]/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <AlertCircle className="w-10 h-10 text-[var(--accent-primary)]" />
          </div>
          <h1 className="text-3xl font-black mb-4 uppercase tracking-tighter">BACKEND_OFFLINE</h1>
          <p className="opacity-40 mb-8 font-mono text-xs">FIREBASE_NOT_CONFIGURED: PERSISTENCE_IS_DISABLED. CHANGES_WILL_NOT_BE_SAVED.</p>
          <div className="p-4 bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/20 rounded-xl mb-8">
            <p className="text-[10px] text-[var(--accent-primary)] font-mono uppercase leading-tight">
              To enable persistence, please accept the Firebase setup terms in the AI Studio interface.
            </p>
          </div>
          <button
            onClick={() => setUser({ email: ADMIN_EMAILS[0] } as FirebaseUser)}
            className="w-full flex items-center justify-center space-x-3 px-8 py-4 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-full font-tech text-xs tracking-[0.2em] hover:bg-[var(--accent-primary)] hover:text-white transition-all"
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>ENTER_DEMO_MODE</span>
          </button>
        </motion.div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)] p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-12 max-w-md w-full text-center"
        >
          <div className="w-20 h-20 bg-[var(--accent-primary)]/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <ShieldCheck className="w-10 h-10 text-[var(--accent-primary)]" />
          </div>
          <h1 className="text-3xl font-black mb-4 uppercase tracking-tighter">SECURE_ACCESS</h1>
          <p className="opacity-40 mb-8 font-mono text-xs">ADMIN_CREDENTIALS_REQUIRED_FOR_SYSTEM_MODIFICATION</p>
          
          {!user ? (
            <div className="space-y-6">
              {!authMethod ? (
                <div className="grid grid-cols-1 gap-4">
                  <button
                    onClick={handleLogin}
                    className="w-full flex items-center justify-center space-x-3 px-8 py-4 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-full font-tech text-xs tracking-[0.2em] hover:bg-[var(--accent-primary)] hover:text-white transition-all"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>GOOGLE_AUTH</span>
                  </button>
                  <button
                    onClick={() => setAuthMethod('phone')}
                    className="w-full flex items-center justify-center space-x-3 px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full font-tech text-xs tracking-[0.2em] hover:bg-white/10 transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    <span>PHONE_OTP_AUTH</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-4 text-left">
                  <button 
                    onClick={() => { setAuthMethod(null); setConfirmationResult(null); }}
                    className="text-[10px] font-tech opacity-40 hover:opacity-100 flex items-center space-x-2 mb-4"
                  >
                    <X className="w-3 h-3" />
                    <span>BACK_TO_METHODS</span>
                  </button>

                  {!confirmationResult ? (
                    <form onSubmit={handleSendOtp} className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">PHONE_NUMBER</label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98808 44659"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors font-mono"
                        />
                      </div>
                      <div id="recaptcha-container"></div>
                      <button
                        type="submit"
                        disabled={isSendingOtp}
                        className="w-full flex items-center justify-center space-x-3 px-8 py-4 bg-[var(--accent-primary)] text-white rounded-full font-tech text-xs tracking-[0.2em] hover:neon-glow transition-all disabled:opacity-50"
                      >
                        {isSendingOtp ? <Loader2 className="w-4 h-4 animate-spin" /> : <Phone className="w-4 h-4" />}
                        <span>SEND_VERIFICATION_CODE</span>
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleVerifyOtp} className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">VERIFICATION_CODE (OTP)</label>
                        <input
                          type="text"
                          required
                          placeholder="123456"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors font-mono tracking-[0.5em] text-center text-xl"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={isVerifyingOtp}
                        className="w-full flex items-center justify-center space-x-3 px-8 py-4 bg-[var(--accent-primary)] text-white rounded-full font-tech text-xs tracking-[0.2em] hover:neon-glow transition-all disabled:opacity-50"
                      >
                        {isVerifyingOtp ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                        <span>VERIFY_AND_ACCESS</span>
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start space-x-3 text-left">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                <div className="text-[10px] text-red-500 font-mono uppercase leading-tight">
                  ACCESS_DENIED: USER_{user.email || user.phoneNumber}_NOT_AUTHORIZED_FOR_SYSTEM_ROOT
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center space-x-3 px-8 py-4 bg-[var(--text-primary)]/5 border border-[var(--glass-border)] rounded-full font-tech text-xs tracking-[0.2em] hover:bg-red-500/20 hover:text-red-500 transition-all"
              >
                <LogOut className="w-4 h-4" />
                <span>TERMINATE_SESSION</span>
              </button>
            </div>
          )}

          {error && (
            <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-[10px] font-mono uppercase">
              {error}
            </div>
          )}
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 space-y-8 md:space-y-0">
          <div>
            <div className="flex items-center space-x-2 text-[var(--accent-primary)] font-tech text-[10px] tracking-[0.3em] mb-4">
              <LayoutDashboard className="w-4 h-4" />
              <span>SYSTEM_DASHBOARD_V3.1</span>
            </div>
            <h1 className="text-5xl font-black tracking-tighter uppercase">
              CORE <span className="text-gradient italic editorial-title">CONTROL</span>
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right hidden sm:block">
              <div className="text-[10px] font-tech opacity-40 uppercase tracking-widest">ACTIVE_USER</div>
              <div className="text-xs font-mono">{user.email || user.phoneNumber}</div>
            </div>
            <button
              onClick={handleLogout}
              className="p-3 bg-[var(--text-primary)]/5 border border-[var(--glass-border)] rounded-full hover:bg-red-500/20 hover:border-red-500/50 transition-all group"
              title="Logout"
            >
              <LogOut className="w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:text-red-500" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-12">
          <button
            onClick={() => setActiveTab('projects')}
            className={`flex items-center space-x-3 px-8 py-4 rounded-full font-tech text-[10px] tracking-[0.2em] transition-all ${
              activeTab === 'projects' 
                ? 'bg-[var(--accent-primary)] text-white neon-glow' 
                : 'bg-[var(--text-primary)]/5 opacity-40 hover:opacity-100'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>PROJECT_LOGS</span>
          </button>
          <button
            onClick={() => setActiveTab('certificates')}
            className={`flex items-center space-x-3 px-8 py-4 rounded-full font-tech text-[10px] tracking-[0.2em] transition-all ${
              activeTab === 'certificates' 
                ? 'bg-[var(--accent-primary)] text-white neon-glow' 
                : 'bg-[var(--text-primary)]/5 opacity-40 hover:opacity-100'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>CREDENTIALS</span>
          </button>
          <button
            onClick={() => setActiveTab('experiences')}
            className={`flex items-center space-x-3 px-8 py-4 rounded-full font-tech text-[10px] tracking-[0.2em] transition-all ${
              activeTab === 'experiences' 
                ? 'bg-[var(--accent-primary)] text-white neon-glow' 
                : 'bg-[var(--text-primary)]/5 opacity-40 hover:opacity-100'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>EXPERIENCE</span>
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`flex items-center space-x-3 px-8 py-4 rounded-full font-tech text-[10px] tracking-[0.2em] transition-all ${
              activeTab === 'users' 
                ? 'bg-[var(--accent-primary)] text-white neon-glow' 
                : 'bg-[var(--text-primary)]/5 opacity-40 hover:opacity-100'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>USER_MANAGEMENT</span>
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            className={`flex items-center space-x-3 px-8 py-4 rounded-full font-tech text-[10px] tracking-[0.2em] transition-all ${
              activeTab === 'messages' 
                ? 'bg-[var(--accent-primary)] text-white neon-glow' 
                : 'bg-[var(--text-primary)]/5 opacity-40 hover:opacity-100'
            }`}
          >
            <Mail className="w-4 h-4" />
            <span>MESSAGE_LOGS</span>
          </button>
        </div>

        {/* Action Bar */}
        <div className="mb-12 flex justify-end">
          {activeTab !== 'users' && activeTab !== 'messages' && (
            <button
              onClick={() => {
                setIsAdding(true);
                setIsEditing(null);
              }}
              className="flex items-center space-x-3 px-8 py-4 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-full font-tech text-[10px] tracking-[0.2em] hover:bg-[var(--accent-secondary)] hover:text-white transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>ADD_NEW_ENTRY</span>
            </button>
          )}
        </div>

        {/* Forms */}
        <AnimatePresence>
          {(isAdding || isEditing) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="glass-card p-8 mb-12 tech-border"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-black uppercase tracking-tight">
                  {isAdding ? 'INITIALIZE_NEW_ENTRY' : 'MODIFY_EXISTING_ENTRY'}
                </h3>
                <button 
                  onClick={() => {
                    setIsAdding(false);
                    setIsEditing(null);
                  }}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {activeTab === 'projects' ? (
                <form onSubmit={isAdding ? handleAddProject : (e) => { e.preventDefault(); handleUpdateProject(isEditing!); }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">TITLE</label>
                      <input
                        type="text"
                        required
                        value={projectForm.title}
                        onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">CATEGORY</label>
                      <input
                        type="text"
                        required
                        value={projectForm.category}
                        onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">DESCRIPTION</label>
                      <textarea
                        required
                        rows={4}
                        value={projectForm.description}
                        onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors resize-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">IMAGE_URL</label>
                      <input
                        type="url"
                        required
                        value={projectForm.imageUrl}
                        onChange={(e) => setProjectForm({ ...projectForm, imageUrl: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">TECHNOLOGIES (COMMA SEPARATED)</label>
                      <input
                        type="text"
                        required
                        value={projectForm.technologies?.join(', ')}
                        onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value.split(',').map(t => t.trim()).filter(t => t !== '') })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">GITHUB_URL</label>
                        <input
                          type="url"
                          value={projectForm.githubUrl}
                          onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">LIVE_URL</label>
                        <input
                          type="url"
                          value={projectForm.liveUrl}
                          onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center space-x-3 px-8 py-4 bg-[var(--accent-primary)] text-white rounded-full font-tech text-[10px] tracking-[0.2em] hover:neon-glow transition-all mt-6"
                    >
                      <Save className="w-4 h-4" />
                      <span>{isAdding ? 'COMMIT_CHANGES' : 'UPDATE_ENTRY'}</span>
                    </button>
                  </div>
                </form>
              ) : activeTab === 'certificates' ? (
                <form onSubmit={isAdding ? handleAddCert : (e) => { e.preventDefault(); handleUpdateCert(isEditing!); }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">TITLE</label>
                      <input
                        type="text"
                        required
                        value={certForm.title}
                        onChange={(e) => setCertForm({ ...certForm, title: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">ISSUER</label>
                      <input
                        type="text"
                        required
                        value={certForm.issuer}
                        onChange={(e) => setCertForm({ ...certForm, issuer: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">DATE</label>
                        <input
                          type="text"
                          required
                          placeholder="Oct 2023"
                          value={certForm.date}
                          onChange={(e) => setCertForm({ ...certForm, date: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">VERIFY_LINK</label>
                        <input
                          type="url"
                          value={certForm.link}
                          onChange={(e) => setCertForm({ ...certForm, link: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">IMAGE_URL</label>
                      <input
                        type="url"
                        required
                        value={certForm.imageUrl}
                        onChange={(e) => setCertForm({ ...certForm, imageUrl: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center space-x-3 px-8 py-4 bg-[var(--accent-primary)] text-white rounded-full font-tech text-[10px] tracking-[0.2em] hover:neon-glow transition-all mt-6"
                    >
                      <Save className="w-4 h-4" />
                      <span>{isAdding ? 'COMMIT_CHANGES' : 'UPDATE_ENTRY'}</span>
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={isAdding ? handleAddExp : (e) => { e.preventDefault(); handleUpdateExp(isEditing!); }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">ROLE</label>
                      <input
                        type="text"
                        required
                        value={expForm.role}
                        onChange={(e) => setExpForm({ ...expForm, role: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">COMPANY</label>
                      <input
                        type="text"
                        required
                        value={expForm.company}
                        onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">DESCRIPTION</label>
                      <textarea
                        required
                        rows={4}
                        value={expForm.description}
                        onChange={(e) => setExpForm({ ...expForm, description: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors resize-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">PERIOD</label>
                        <input
                          type="text"
                          required
                          placeholder="Apr 2026 - May 2026"
                          value={expForm.period}
                          onChange={(e) => setExpForm({ ...expForm, period: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">LOCATION</label>
                        <input
                          type="text"
                          required
                          value={expForm.location}
                          onChange={(e) => setExpForm({ ...expForm, location: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">TYPE</label>
                        <input
                          type="text"
                          required
                          placeholder="Internship / Full-time"
                          value={expForm.type}
                          onChange={(e) => setExpForm({ ...expForm, type: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-tech opacity-40 mb-2 uppercase tracking-widest">OFFER_LETTER_LINK</label>
                        <input
                          type="url"
                          value={expForm.link}
                          onChange={(e) => setExpForm({ ...expForm, link: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[var(--accent-primary)] outline-none transition-colors"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center space-x-3 px-8 py-4 bg-[var(--accent-primary)] text-white rounded-full font-tech text-[10px] tracking-[0.2em] hover:neon-glow transition-all mt-6"
                    >
                      <Save className="w-4 h-4" />
                      <span>{isAdding ? 'COMMIT_CHANGES' : 'UPDATE_ENTRY'}</span>
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* List */}
        <div className="grid grid-cols-1 gap-6">
          {activeTab === 'projects' ? (
            projects.map((project) => (
              <div key={project.id} className="glass-card p-6 flex items-center justify-between group hover:border-[var(--accent-primary)]/30 transition-all">
                <div className="flex items-center space-x-6">
                  <div className="w-24 h-16 rounded-lg overflow-hidden border border-white/10">
                    <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <div className="text-[10px] font-tech text-[var(--accent-primary)] tracking-widest uppercase mb-1">{project.category}</div>
                    <h4 className="text-xl font-bold uppercase tracking-tight">{project.title}</h4>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => {
                      setProjectForm(project);
                      setIsEditing(project.id);
                      setIsAdding(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="p-3 bg-white/5 rounded-full hover:bg-[var(--accent-primary)] hover:text-white transition-all"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteProject(project.id)}
                    className="p-3 bg-white/5 rounded-full hover:bg-red-500 hover:text-white transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          ) : activeTab === 'certificates' ? (
            certificates.map((cert) => (
              <div key={cert.id} className="glass-card p-6 flex items-center justify-between group hover:border-[var(--accent-primary)]/30 transition-all">
                <div className="flex items-center space-x-6">
                  <div className="w-24 h-16 rounded-lg overflow-hidden border border-white/10">
                    <img src={cert.imageUrl} alt={cert.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <div className="text-[10px] font-tech text-[var(--accent-primary)] tracking-widest uppercase mb-1">{cert.issuer}</div>
                    <h4 className="text-xl font-bold uppercase tracking-tight">{cert.title}</h4>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => {
                      setCertForm(cert);
                      setIsEditing(cert.id);
                      setIsAdding(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="p-3 bg-white/5 rounded-full hover:bg-[var(--accent-primary)] hover:text-white transition-all"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteCert(cert.id)}
                    className="p-3 bg-white/5 rounded-full hover:bg-red-500 hover:text-white transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          ) : activeTab === 'experiences' ? (
            experiences.map((exp) => (
              <div key={exp.id} className="glass-card p-6 flex items-center justify-between group hover:border-[var(--accent-primary)]/30 transition-all">
                <div className="flex items-center space-x-6">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-[10px] font-tech text-[var(--accent-primary)] tracking-widest uppercase mb-1">{exp.company}</div>
                    <h4 className="text-xl font-bold uppercase tracking-tight">{exp.role}</h4>
                    <div className="text-[10px] font-mono opacity-40">{exp.period} | {exp.location}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => {
                      setExpForm(exp);
                      setIsEditing(exp.id);
                      setIsAdding(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="p-3 bg-white/5 rounded-full hover:bg-[var(--accent-primary)] hover:text-white transition-all"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteExp(exp.id)}
                    className="p-3 bg-white/5 rounded-full hover:bg-red-500 hover:text-white transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          ) : activeTab === 'users' ? (
            allUsers.map((u) => (
              <div key={u.id} className="glass-card p-6 flex items-center justify-between group hover:border-[var(--accent-primary)]/30 transition-all">
                <div className="flex items-center space-x-6">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10">
                    {u.photoURL ? (
                      <img src={u.photoURL} alt={u.displayName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-full h-full bg-[var(--accent-primary)]/20 flex items-center justify-center">
                        <Users className="w-6 h-6 text-[var(--accent-primary)]" />
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="text-[10px] font-tech text-[var(--accent-primary)] tracking-widest uppercase mb-1">{u.role}</div>
                    <h4 className="text-xl font-bold uppercase tracking-tight">{u.displayName || 'ANONYMOUS_USER'}</h4>
                    <div className="text-[10px] font-mono opacity-40">{u.email}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  {u.email && !ADMIN_EMAILS.includes(u.email) && u.email !== '+919880844659' && u.id !== user?.uid && (
                    <button
                      onClick={() => handleUpdateUserRole(u.id, u.role === 'admin' ? 'user' : 'admin')}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-full font-tech text-[10px] tracking-widest transition-all ${
                        u.role === 'admin'
                          ? 'bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white'
                          : 'bg-green-500/10 text-green-500 border border-green-500/20 hover:bg-green-500 hover:text-white'
                      }`}
                    >
                      <ShieldCheck className="w-3 h-3" />
                      <span>{u.role === 'admin' ? 'REVOKE_ADMIN' : 'GRANT_ADMIN'}</span>
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            messages.map((msg) => (
              <div key={msg.id} className="glass-card p-8 group hover:border-[var(--accent-primary)]/30 transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                  <Mail className="w-24 h-24" />
                </div>
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 relative z-10">
                  <div className="space-y-4 flex-1">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                        <Send className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-[10px] font-tech text-accent tracking-widest uppercase mb-1">MESSAGE_RECEIVED</div>
                        <h4 className="text-xl font-bold uppercase tracking-tight">{msg.subject || 'NO_SUBJECT'}</h4>
                      </div>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                      <p className="text-sm leading-relaxed opacity-80 whitespace-pre-wrap">{msg.message}</p>
                    </div>
                    <div className="flex flex-wrap gap-4 text-[10px] font-mono opacity-40">
                      <div className="flex items-center space-x-2">
                        <Users className="w-3 h-3" />
                        <span>FROM: {msg.name}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Mail className="w-3 h-3" />
                        <span>EMAIL: {msg.email}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Activity className="w-3 h-3" />
                        <span>TIMESTAMP: {new Date(msg.createdAt).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <a 
                      href={`mailto:${msg.email}`}
                      className="p-3 bg-white/5 rounded-full hover:bg-accent hover:text-white transition-all"
                      title="Reply via Email"
                    >
                      <Send className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => handleDeleteMessage(msg.id)}
                      className="p-3 bg-white/5 rounded-full hover:bg-red-500 hover:text-white transition-all"
                      title="Delete Message"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
