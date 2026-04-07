import { Project, Certificate, Skill, Experience } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'aurael',
    title: 'Aurael',
    description: 'AI-powered mental wellness and self-help web platform designed to support emotional health through reflective prompts, journaling features, and calming UI interactions.',
    technologies: ['React', 'HTML', 'CSS', 'JavaScript', 'UI/UX Design'],
    imageUrl: 'https://images.unsplash.com/photo-1528319725582-ddc0b610117c?auto=format&fit=crop&q=80&w=1200',
    liveUrl: 'https://aurael.vercel.app/',
    githubUrl: 'https://github.com/xozavii/Aurael',
    category: 'Web App',
    createdAt: Date.now()
  },
  {
    id: 'zarvis',
    title: 'Zarvis',
    description: 'Futuristic AI companion inspired by a JARVIS-like assistant. Integrates conversational AI, user memory storage, and dynamic UI interactions with mood-aware responses.',
    technologies: ['Firebase', 'React', 'Next.js', 'AI APIs', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200',
    category: 'AI System',
    status: 'in-progress',
    createdAt: Date.now()
  },
  {
    id: 'ghosted',
    title: 'Ghosted',
    description: 'Gen-Z focused interactive web game featuring Brainrot Mode (meme quiz) and GK Mode (competitive quiz). Neon-themed responsive interface with real-time gameplay.',
    technologies: ['React', 'Next.js', 'Firebase', 'JavaScript', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=1200',
    category: 'Game',
    status: 'in-progress',
    createdAt: Date.now()
  },
  {
    id: 'face-recognitor',
    title: 'Face Recognitor',
    description: 'Computer vision application that detects and recognizes faces using machine learning techniques. Explores real-world AI applications in security and surveillance.',
    technologies: ['Python', 'OpenCV'],
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1200',
    liveUrl: 'https://xozavii.github.io/Face-Recognizer/',
    githubUrl: 'https://github.com/xozavii/Face-Recognizer',
    category: 'AI/ML',
    createdAt: Date.now()
  },
  {
    id: 'heart-calculator',
    title: 'Heart Calculator',
    description: 'Creative heart-themed interactive calculator built to demonstrate JavaScript logic implementation combined with engaging UI design.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    imageUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=1200',
    liveUrl: 'https://xozavii.github.io/Heart-Calculator/',
    githubUrl: 'https://github.com/xozavii/Heart-Calculator',
    category: 'Web Tool',
    createdAt: Date.now()
  }
];

export const INITIAL_CERTIFICATES: Certificate[] = [
  {
    id: 'prompt-engineering',
    title: 'Prompt Engineering for ChatGPT',
    issuer: 'Vanderbilt University / Coursera',
    date: '2026',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200',
    link: 'https://www.linkedin.com/posts/zaveriya_promptengineering-chatgpt-artificialintelligence-activity-7445525955890302977-xbxK',
    createdAt: Date.now()
  },
  {
    id: 'data-science-cambridge',
    title: 'Data Science Certification',
    issuer: 'UniAthena x Cambridge University',
    date: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200',
    link: 'https://www.linkedin.com/posts/zaveriya_datascience-uniathena-cambridge-activity-7440642044894715904-CYMA',
    createdAt: Date.now()
  },
  {
    id: 'machine-learning-simplilearn',
    title: 'Machine Learning Course',
    issuer: 'Simplilearn',
    date: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&q=80&w=1200',
    link: 'https://www.linkedin.com/posts/zaveriya_machinelearning-simplilearn-skillup-activity-7440109257590472705-nIjC',
    createdAt: Date.now()
  },
  {
    id: 'techceleration-2025',
    title: 'Techceleration 2025',
    issuer: 'Beyond Bengaluru',
    date: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1558403194-611308249627?auto=format&fit=crop&q=80&w=1200',
    link: 'https://www.linkedin.com/posts/zaveriya_techceleration2025-beyondbengaluru-innovation-activity-7439856859303477249-6u4C',
    createdAt: Date.now()
  },
  {
    id: 'startup-pitch',
    title: 'Startup Pitch Competition',
    issuer: 'Innovation Hub',
    date: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=1200',
    link: 'https://www.linkedin.com/posts/zaveriya_startuppitch-innovation-studentprojects-activity-7439408480828157952-zylJ',
    createdAt: Date.now()
  },
  {
    id: 'invento-first-place',
    title: 'Invento National Level Fest - 1st Place',
    issuer: 'Invento',
    date: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1531050171669-014464ce50e7?auto=format&fit=crop&q=80&w=1200',
    link: 'https://www.linkedin.com/posts/zaveriya_invento-nationallevelfest-firstplace-activity-7438490897605971968-CXjL',
    createdAt: Date.now()
  },
  {
    id: 'samshodhana-vtu',
    title: 'Samshodhana Research Presentation',
    issuer: 'VR IF Samshodhana - VTU',
    date: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=1200',
    link: 'https://www.linkedin.com/posts/zaveriya_samshodhana-vrifsamshodhana-vtu-activity-7437191059555844096-WP5U',
    createdAt: Date.now()
  },
  {
    id: 'design-thinking-ibm',
    title: 'Enterprise Design Thinking Practitioner',
    issuer: 'IBM SkillsBuild',
    date: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=1200',
    link: 'https://www.linkedin.com/posts/zaveriya_designthinking-innovation-ibm-activity-7435340866287869953-uGmL',
    createdAt: Date.now()
  },
  {
    id: 'cybersecurity-ctf',
    title: 'Cybersecurity CTF - Women in Tech',
    issuer: 'CySecK',
    date: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200',
    link: 'https://www.linkedin.com/posts/zaveriya_cybersecurity-ctf-womenintech-activity-7434995505581051904-xu00',
    createdAt: Date.now()
  },
  {
    id: 'advanced-computer-skills',
    title: 'Advanced Computer Skills',
    issuer: 'SkillUp',
    date: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=1200',
    link: 'https://www.linkedin.com/posts/zaveriya_lifelonglearning-skillup-advancedcomputerskills-activity-7423330262341836801-Y2E8',
    createdAt: Date.now()
  },
  {
    id: 'excel-data-analysis',
    title: 'Excel for Data Analysis',
    issuer: 'WorkIndia',
    date: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1537432376769-00f5c2f4c8d2?auto=format&fit=crop&q=80&w=1200',
    link: 'https://www.linkedin.com/posts/zaveriya_excel-workindia-dataanalysis-activity-7417975633370189824-y0L2',
    createdAt: Date.now()
  },
  {
    id: 'python-scaler',
    title: 'Python Programming',
    issuer: 'Scaler',
    date: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200',
    link: 'https://www.linkedin.com/posts/zaveriya_python-scaler-pythonprogramming-activity-7409981330081583104-EGLx',
    createdAt: Date.now()
  },
  {
    id: 'ai-literacy-ibm',
    title: 'AI Literacy',
    issuer: 'IBM SkillsBuild',
    date: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1200',
    link: 'https://www.linkedin.com/posts/zaveriya_ailiteracy-ibmskillsbuild-artificialintelligence-activity-7409959288892219392-MEW9',
    createdAt: Date.now()
  },
  {
    id: 'cybersecurity-cyseck',
    title: 'Cybersecurity Certification',
    issuer: 'CySecK / K-Tech',
    date: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200',
    link: 'https://www.linkedin.com/posts/zaveriya_cybersecurity-cyseck-ktech-activity-7409923485336203265-wMYO',
    createdAt: Date.now()
  },
  {
    id: 'ai-cisco',
    title: 'AI and Data Science',
    issuer: 'Cisco Networking Academy',
    date: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200',
    link: 'https://www.linkedin.com/posts/zaveriya_artificialintelligence-cisco-aianddatascience-activity-7409226081179754496-M2XD',
    createdAt: Date.now()
  },
  {
    id: 'cybersecurity-cisco',
    title: 'Cybersecurity Awareness',
    issuer: 'Cisco Networking Academy',
    date: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200',
    link: 'https://www.linkedin.com/posts/zaveriya_cybersecurity-cisconetworkingacademy-cyberawareness-activity-7409225698613227520-Hvee',
    createdAt: Date.now()
  }
];

export const INITIAL_EXPERIENCES: Experience[] = [
  {
    id: 'bluestock-fintech',
    role: 'Data Analyst Intern',
    company: 'Bluestock Fintech',
    period: 'Apr 2026 - May 2026',
    location: 'Remote',
    description: 'Collaborating with the leadership team to gain hands-on experience in a dynamic fintech environment, focusing on data analysis and performance assessment.',
    type: 'Part-time',
    link: 'https://drive.google.com/file/d/10kHaO23UlEDCYMx6DCsIbZmJ6_bCOhhi/view?usp=sharing',
    createdAt: Date.now()
  },
  {
    id: 'maincrafts-technology',
    role: 'Full Stack Web Development Intern',
    company: 'Maincrafts Technology',
    period: 'Mar 2026 - Apr 2026',
    location: 'Remote',
    description: 'Developing essential skills and gaining practical knowledge in full-stack web development through professional project implementation.',
    type: 'Internship',
    link: 'https://drive.google.com/file/d/17cYW1PuK1FTgY7wOzrBSYQyeaMRNBsp-/view?usp=sharing',
    createdAt: Date.now()
  }
];

export const SKILLS: Skill[] = [
  { name: 'Python', level: 85, category: 'languages' },
  { name: 'C', level: 75, category: 'languages' },
  { name: 'Java', level: 60, category: 'languages' },
  { name: 'React / Next.js', level: 90, category: 'frontend' },
  { name: 'HTML / CSS / JS', level: 95, category: 'frontend' },
  { name: 'Firebase', level: 85, category: 'backend' },
  { name: 'OpenCV', level: 80, category: 'ai' },
  { name: 'Advanced Engineering Prompting', level: 95, category: 'ai' },
  { name: 'Cloud and AI Expert', level: 90, category: 'cloud' },
  { name: 'Data Structures', level: 70, category: 'infrastructure' },
  { name: 'GitHub', level: 90, category: 'tools' },
  { name: 'MS Excel / Word', level: 95, category: 'tools' }
];
