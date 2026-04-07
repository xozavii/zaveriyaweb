import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Send, MapPin, Phone, CheckCircle2, AlertCircle, Star, Shield } from 'lucide-react';
import React, { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import StarElement from './StarElement';
import DiscordIcon from './DiscordIcon';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMessage('');

    try {
      await addDoc(collection(db, 'messages'), {
        ...formData,
        createdAt: Date.now()
      });
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('Error sending message:', error);
      setStatus('error');
      setErrorMessage('Failed to transmit payload. Please check your connection.');
    }
  };

  return (
    <section id="contact" className="py-24 bg-[var(--bg-primary)] transition-colors duration-500 relative overflow-hidden">
      {/* Background Star Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
        <StarElement className="absolute top-1/4 left-[5%]" size={300} delay={0.5} />
        <StarElement className="absolute bottom-1/4 right-[5%]" size={400} delay={1} />
        <StarElement className="absolute top-1/2 right-1/4" size={150} delay={1.5} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 space-y-4 md:space-y-0">
          <div className="max-w-2xl">
            <div className="flex items-center space-x-4 mb-4">
              <StarElement size={20} />
              <h2 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase">
                ESTABLISH <span className="text-accent editorial-title italic">COMMUNICATION</span>
              </h2>
            </div>
            <p className="opacity-60 text-lg leading-relaxed font-light">
              Interested in collaborating or just want to say hi? Feel free to reach out through any of the channels below.
            </p>
          </div>
          <div className="flex items-center space-x-4 text-sm font-mono opacity-40">
            <Send className="w-4 h-4" />
            <span>{status === 'sending' ? 'TRANSMITTING DATA...' : 'ESTABLISHING CONNECTION...'}</span>
            <StarElement size={30} rotate={true} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 hover:border-accent/50 transition-all duration-500 hover:neon-glow relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 opacity-5">
                <StarElement size={150} />
              </div>
              <div className="flex items-center space-x-4 mb-6 relative z-10">
                <div className="p-3 bg-accent/20 border border-accent/30 rounded-xl">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-widest text-accent">Email</h3>
                  <div className="flex items-center space-x-2">
                    <a href="mailto:zaveriya.edu@gmail.com" className="opacity-60 hover:opacity-100 hover:text-accent transition-all">zaveriya.edu@gmail.com</a>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText('zaveriya.edu@gmail.com');
                        alert('Email copied to clipboard!');
                      }}
                      className="p-1 hover:bg-accent/10 rounded transition-colors"
                      title="Copy email"
                    >
                      <CheckCircle2 className="w-3 h-3 opacity-40 hover:opacity-100" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-4 mb-6 relative z-10">
                <div className="p-3 bg-accent/20 border border-accent/30 rounded-xl">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-widest text-accent">Location</h3>
                  <p className="opacity-60">Belgaum, Karnataka, India</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 relative z-10">
                <div className="p-3 bg-accent/20 border border-accent/30 rounded-xl">
                  <DiscordIcon size={24} className="text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-widest text-accent">Discord</h3>
                  <p className="opacity-60">xozaviii</p>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="flex flex-col items-center space-y-2">
                <motion.a
                  href="https://tryhackme.com/p/zaveriya"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ 
                    scale: 1.1, 
                    rotate: [0, 5, -5, 5, 0],
                    transition: { duration: 0.3 }
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full p-6 glass-card border border-[var(--glass-border)] hover:border-accent/50 transition-all duration-500 group relative overflow-hidden flex items-center justify-center"
                >
                  <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Shield className="w-8 h-8 opacity-60 group-hover:text-accent group-hover:opacity-100 transition-all relative z-10" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-60 transition-opacity pointer-events-none">
                    <StarElement size={60} rotate={true} />
                  </div>
                </motion.a>
                <span className="font-tech text-[8px] tracking-[0.3em] opacity-40 uppercase">TRYHACKME</span>
              </div>

              <div className="flex flex-col items-center space-y-2">
                <motion.a
                  href="https://discord.com/users/xozaviii"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ 
                    scale: 1.1, 
                    rotate: [0, -5, 5, -5, 0],
                    transition: { duration: 0.3 }
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full p-6 glass-card border border-[var(--glass-border)] hover:border-accent/50 transition-all duration-500 group relative overflow-hidden flex items-center justify-center"
                >
                  <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <DiscordIcon size={32} className="opacity-60 group-hover:text-accent group-hover:opacity-100 transition-all relative z-10" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-60 transition-opacity pointer-events-none">
                    <StarElement size={60} rotate={true} />
                  </div>
                </motion.a>
                <span className="font-tech text-[8px] tracking-[0.3em] opacity-40 uppercase">DISCORD</span>
              </div>

              <div className="flex flex-col items-center space-y-2">
                <motion.a
                  href="https://github.com/xozavii"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ 
                    scale: 1.1, 
                    rotate: [0, 5, -5, 5, 0],
                    transition: { duration: 0.3 }
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full p-6 glass-card border border-[var(--glass-border)] hover:border-accent/50 transition-all duration-500 group relative overflow-hidden flex items-center justify-center"
                >
                  <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Github className="w-8 h-8 opacity-60 group-hover:text-accent group-hover:opacity-100 transition-all relative z-10" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-60 transition-opacity pointer-events-none">
                    <StarElement size={60} rotate={true} />
                  </div>
                </motion.a>
                <span className="font-tech text-[8px] tracking-[0.3em] opacity-40 uppercase">GITHUB</span>
              </div>

              <div className="flex flex-col items-center space-y-2">
                <motion.a
                  href="https://linkedin.com/in/zaveriya"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ 
                    scale: 1.1, 
                    rotate: [0, -5, 5, -5, 0],
                    transition: { duration: 0.3 }
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full p-6 glass-card border border-[var(--glass-border)] hover:border-accent/50 transition-all duration-500 group relative overflow-hidden flex items-center justify-center"
                >
                  <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Linkedin className="w-8 h-8 opacity-60 group-hover:text-accent group-hover:opacity-100 transition-all relative z-10" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-60 transition-opacity pointer-events-none">
                    <StarElement size={60} rotate={true} />
                  </div>
                </motion.a>
                <span className="font-tech text-[8px] tracking-[0.3em] opacity-40 uppercase">LINKEDIN</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 hover:border-accent/50 transition-all duration-500 hover:neon-glow relative z-10 overflow-hidden"
          >
            <div className="absolute -left-10 -bottom-10 opacity-5">
              <StarElement size={150} rotate={true} />
            </div>
            <form onSubmit={handleSubmit} className="space-y-6 relative z-20">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="relative">
                  <label className="block text-xs font-mono opacity-40 uppercase mb-2">IDENTIFIER</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[var(--text-primary)]/[0.03] border border-[var(--text-primary)]/20 rounded-xl px-4 py-4 focus:outline-none focus:border-accent focus:bg-[var(--text-primary)]/[0.08] transition-all text-[var(--text-primary)] placeholder:text-[var(--text-primary)]/30"
                    placeholder="NAME_HERE"
                  />
                </div>
                <div className="relative">
                  <label className="block text-xs font-mono opacity-40 uppercase mb-2">COMM_CHANNEL</label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[var(--text-primary)]/[0.03] border border-[var(--text-primary)]/20 rounded-xl px-4 py-4 focus:outline-none focus:border-accent focus:bg-[var(--text-primary)]/[0.08] transition-all text-[var(--text-primary)] placeholder:text-[var(--text-primary)]/30"
                    placeholder="EMAIL_HERE"
                  />
                </div>
              </div>
              <div className="relative">
                <label className="block text-xs font-mono opacity-40 uppercase mb-2">PROTOCOL_SUBJECT</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-[var(--text-primary)]/[0.03] border border-[var(--text-primary)]/20 rounded-xl px-4 py-4 focus:outline-none focus:border-accent focus:bg-[var(--text-primary)]/[0.08] transition-all text-[var(--text-primary)] placeholder:text-[var(--text-primary)]/30"
                  placeholder="SUBJECT_HERE"
                />
              </div>
              <div className="relative">
                <label className="block text-xs font-mono opacity-40 uppercase mb-2">DATA_PAYLOAD</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[var(--text-primary)]/[0.03] border border-[var(--text-primary)]/20 rounded-xl px-4 py-4 focus:outline-none focus:border-accent focus:bg-[var(--text-primary)]/[0.08] transition-all resize-none text-[var(--text-primary)] placeholder:text-[var(--text-primary)]/30"
                  placeholder="MESSAGE_HERE..."
                />
              </div>
              
              <button
                disabled={status === 'sending'}
                type="submit"
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center space-x-2 ${
                  status === 'success' ? 'bg-green-500 text-white' : 
                  status === 'error' ? 'bg-red-500 text-white' : 
                  'bg-accent text-white hover:neon-glow'
                }`}
              >
                {status === 'idle' && (
                  <>
                    <span>SEND MESSAGE</span>
                    <Send className="w-5 h-5" />
                  </>
                )}
                {status === 'sending' && (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                    <span>TRANSMITTING...</span>
                  </>
                )}
                {status === 'success' && (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>PAYLOAD_DELIVERED</span>
                  </>
                )}
                {status === 'error' && (
                  <>
                    <AlertCircle className="w-5 h-5" />
                    <span>TRANSMISSION_FAILED</span>
                  </>
                )}
              </button>

              {status === 'error' && (
                <p className="text-red-500 text-xs font-mono text-center mt-2">{errorMessage}</p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
