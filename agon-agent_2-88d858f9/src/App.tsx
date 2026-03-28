import React, { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import { 
  Mail, Linkedin, Github, Download, ExternalLink, 
  Calendar, MapPin, Award, Code2, Database, 
  BarChart3, Brain, TrendingUp 
} from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  github?: string;
  demo?: string;
  metrics?: string;
}

interface Experience {
  id: number;
  company: string;
  role: string;
  location: string;
  period: string;
  description: string[];
  metrics?: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: "Customer Segmentation Analysis",
    description: "Applied clustering techniques to segment customers based on behavioral data.",
    longDescription: "Conducted comprehensive exploratory data analysis and feature engineering on customer datasets. Utilized K-means clustering to identify distinct customer segments, visualized using Seaborn and Matplotlib. The analysis provided actionable insights for targeted marketing strategies.",
    image: "/images/project1.jpg",
    technologies: ["Python", "Pandas", "Scikit-learn", "Seaborn", "Matplotlib"],
    metrics: "Identified 4 distinct customer segments"
  },
  {
    id: 2,
    title: "Predictive Analytics Model",
    description: "Built ML models using Scikit-learn to predict business outcomes with high accuracy.",
    longDescription: "Developed and optimized multiple machine learning models including regression and classification algorithms. Performed model evaluation using accuracy, precision, recall, and RMSE metrics. Implemented cross-validation and hyperparameter tuning for optimal performance.",
    image: "/images/project2.jpg",
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
    metrics: "Achieved 92% model accuracy"
  },
  {
    id: 3,
    title: "Automated Data Reporting System",
    description: "Developed Python-based automated reporting workflows for enhanced efficiency.",
    longDescription: "Created an end-to-end automated reporting pipeline that processes raw data, generates visualizations, and distributes reports. Reduced manual reporting effort significantly by implementing scheduled tasks and dynamic dashboard generation.",
    image: "/images/project3.jpg",
    technologies: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter"],
    metrics: "Reduced manual effort by 40%"
  }
];

const experiences: Experience[] = [
  {
    id: 1,
    company: "Hanumant Technology Pvt. Ltd.",
    role: "Data Scientist Intern",
    location: "Lucknow, India",
    period: "October 2024 – Present",
    description: [
      "Built and optimized machine learning models to support predictive analytics and business decision-making",
      "Performed exploratory data analysis (EDA) and feature engineering on large datasets",
      "Improved model performance by 27% through advanced feature engineering techniques",
      "Collaborated with cross-functional teams to convert business requirements into data-driven solutions"
    ],
    metrics: ["+27% Model Performance"]
  },
  {
    id: 2,
    company: "Softmind Software Technologies",
    role: "Data Analyst Intern",
    location: "Delhi, India",
    period: "April 2024 – July 2024",
    description: [
      "Analyzed business datasets to identify trends, patterns, and actionable insights",
      "Automated dashboards and recurring reports using Power BI and Python",
      "Cleaned and transformed raw data improving data accuracy by 40%",
      "Reduced manual reporting effort by 40% through automation"
    ],
    metrics: ["-40% Manual Effort"]
  },
  {
    id: 3,
    company: "TechSaksham",
    role: "Chatbot Developer",
    location: "India",
    period: "January 2025 – February 2025",
    description: [
      "Developed NLP-based chatbot solutions to automate user queries",
      "Implemented intent recognition workflows achieving high query resolution accuracy",
      "Integrated machine learning models for enhanced conversational capabilities",
      "Improved response efficiency through advanced natural language processing"
    ]
  }
];

const skills = {
  "Programming": ["Python", "Java", "C++", "SQL"],
  "Data Science": ["Pandas", "NumPy", "Scikit-learn", "EDA", "Feature Engineering"],
  "Visualization": ["Power BI", "Tableau", "Matplotlib", "Seaborn"],
  "ML & AI": ["Regression", "Classification", "Clustering", "Model Evaluation"],
  "Databases & Tools": ["MongoDB", "Git", "Jupyter", "HTML/CSS/JS"]
};

function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { scrollYProgress } = useScroll();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setActiveSection(id);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', email: '', message: '' });
      }, 2500);
    }
  };

  // Active section tracking
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.6, rootMargin: '-80px 0px -20% 0px' }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const profileImage = "/images/profile.jpg";
  const heroBg = "/images/hero-bg.jpg";

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-teal-500 z-50 origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-40 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-teal-600 to-sky-500 flex items-center justify-center">
              <span className="text-white font-bold text-xl">AG</span>
            </div>
            <div>
              <div className="font-semibold text-xl tracking-tight">Avantika Gaur</div>
              <div className="text-[10px] text-white/50 -mt-1">DATA SCIENTIST</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-10 text-sm font-medium">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'experience', label: 'Experience' },
              { id: 'skills', label: 'Skills' },
              { id: 'projects', label: 'Projects' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`transition-colors hover:text-teal-400 ${activeSection === item.id ? 'text-teal-400' : 'text-white/80'}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <motion.a
              href="https://linkedin.com/in/avantika-gaur"
              target="_blank"
              whileHover={{ scale: 1.1 }}
              className="p-2.5 rounded-full hover:bg-white/5 transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </motion.a>
            
            <motion.button
              onClick={() => {
                const link = document.createElement('a');
                link.href = '#contact';
                link.click();
              }}
              whileHover={{ scale: 1.05 }}
              className="px-6 py-2.5 bg-white text-black rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-white/90 transition-all active:scale-95"
            >
              <Mail className="w-4 h-4" />
              CONTACT
            </motion.button>

            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.open('https://drive.google.com/file/d/example/resume', '_blank'); // Placeholder
                alert("Resume would be downloaded here in a real portfolio");
              }}
              className="flex items-center gap-2 px-5 py-2.5 border border-white/30 hover:border-white/60 rounded-full text-sm font-medium transition-all"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Resume</span>
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="min-h-screen pt-20 relative flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Background" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/90 via-[#050505]/95 to-[#050505]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 text-xs tracking-[2px] mb-6">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                  OPEN TO OPPORTUNITIES
                </div>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-7xl md:text-[92px] font-semibold tracking-tighter leading-none"
              >
                AVANTIKA<br />GAUR
              </motion.h1>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-2xl md:text-4xl text-white/70 font-light tracking-tight"
              >
                Data Scientist &amp; ML Engineer
              </motion.div>

              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="max-w-lg text-lg text-white/70"
              >
                Transforming complex data into actionable intelligence. 
                Passionate about building intelligent systems that drive business impact.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="flex flex-wrap gap-4 pt-4"
              >
                <button 
                  onClick={() => scrollToSection('projects')}
                  className="group px-8 py-4 bg-white text-black rounded-2xl font-semibold flex items-center gap-3 hover:bg-white/90 transition-all active:scale-[0.985]"
                >
                  VIEW PROJECTS
                  <ExternalLink className="w-4 h-4 group-hover:rotate-45 transition" />
                </button>
                
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-4 border border-white/40 hover:bg-white/5 rounded-2xl font-medium transition-all flex items-center gap-3"
                >
                  LET&apos;S CONNECT
                </button>
              </motion.div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="md:col-span-5 flex justify-center md:justify-end relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, type: "spring", bounce: 0.3 }}
              className="relative"
            >
              <div className="absolute -inset-6 bg-gradient-to-br from-teal-500/30 to-sky-400/30 rounded-[4rem] -rotate-6"></div>
              
              <div className="relative w-80 h-80 md:w-[380px] md:h-[380px] rounded-3xl overflow-hidden border-8 border-white/90 shadow-2xl">
                <img 
                  src={profileImage} 
                  alt="Avantika Gaur" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex items-center gap-3 text-sm">
                    <div className="flex -space-x-4">
                      <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center text-[10px] text-black font-bold border-2 border-[#050505]">P</div>
                      <div className="w-7 h-7 bg-teal-500 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-[#050505]">B</div>
                    </div>
                    <div>
                      <div className="font-mono text-xs tracking-widest text-white/70">CURRENTLY AT</div>
                      <div className="text-white font-semibold">HANUMANT TECH</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div 
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="absolute bottom-12 left-1/2 flex flex-col items-center text-white/40 text-xs tracking-widest"
        >
          SCROLL TO EXPLORE
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-white/30 to-transparent mt-3"></div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 border-t border-white/10 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-x-16">
            <div className="md:col-span-5">
              <div className="sticky top-28">
                <div className="uppercase tracking-[3px] text-xs font-medium text-teal-400 mb-3">CHAPTER 01</div>
                <h2 className="text-6xl font-semibold tracking-tighter">About Me</h2>
                <div className="h-px w-16 bg-white/30 my-8"></div>
                
                <p className="text-white/60 leading-relaxed pr-8">
                  With a strong foundation in computer applications and hands-on experience in data science, 
                  I bridge the gap between raw data and meaningful business outcomes.
                </p>
              </div>
            </div>

            <div className="md:col-span-7 mt-16 md:mt-0">
              <div className="prose prose-invert max-w-none text-lg leading-relaxed text-white/80">
                <p className="mb-8">
                  Data Science professional with hands-on experience in machine learning, exploratory data analysis (EDA), and 
                  AI-driven solutions. Strong expertise in Python, statistical analysis, and data visualization.
                </p>
                <p>
                  I have delivered significant impact through internships by creating predictive insights and automated 
                  reporting solutions. My passion lies in transforming complex datasets into actionable business intelligence 
                  and working with diverse teams to solve real-world problems.
                </p>
              </div>

              <div className="mt-16 grid grid-cols-2 gap-8">
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/50 mb-4">EDUCATION</div>
                  <div className="space-y-6">
                    <div>
                      <div className="font-semibold">BCA in Computer Science</div>
                      <div className="text-sm text-white/60">Chhatrapati Shahu Ji Maharaj University</div>
                      <div className="text-xs text-white/40 mt-1">2022 — 2025 • Unnao, India</div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/50 mb-4">CERTIFICATIONS</div>
                  <div className="space-y-5 text-sm">
                    <div className="flex gap-3">
                      <Award className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                      <div>Tata Group — Cybersecurity Analyst</div>
                    </div>
                    <div className="flex gap-3">
                      <Award className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                      <div>Mastercard — Cybersecurity Job Simulation</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-24 bg-[#050505] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <div className="uppercase text-xs tracking-[3px] text-teal-400 mb-2">CHAPTER 02</div>
              <h2 className="text-6xl font-semibold tracking-tighter">Experience</h2>
            </div>
            <div className="text-white/40 max-w-[260px] text-sm hidden md:block">
              Where I&apos;ve applied my data science expertise in real-world settings
            </div>
          </div>

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div 
                key={exp.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="grid md:grid-cols-12 gap-8 group"
              >
                <div className="md:col-span-4">
                  <div className="flex items-center gap-4 text-sm text-white/60 mb-1">
                    <Calendar className="w-4 h-4" />
                    {exp.period}
                  </div>
                  <div className="font-semibold text-xl text-white tracking-tight">{exp.role}</div>
                  <div className="flex items-center gap-2 text-white/70 mt-1">
                    <MapPin className="w-3.5 h-3.5" /> {exp.location}
                  </div>
                  <div className="mt-2 text-xs uppercase font-mono tracking-widest text-teal-400">{exp.company}</div>
                </div>
                
                <div className="md:col-span-8">
                  <div className="glass p-8 rounded-3xl">
                    <ul className="space-y-4 text-white/80">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex gap-4 text-[15px]">
                          <span className="text-teal-400 mt-1.5 text-xl leading-none">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    
                    {exp.metrics && (
                      <div className="mt-8 pt-8 border-t border-white/10 flex gap-4">
                        {exp.metrics.map((metric, idx) => (
                          <div key={idx} className="px-5 py-2 bg-white/5 text-xs font-mono tracking-wider rounded-2xl flex items-center gap-2">
                            <TrendingUp className="text-emerald-400" /> {metric}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-24 border-t border-white/10 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-20">
            <div className="md:w-5/12">
              <div className="uppercase text-xs tracking-[3px] text-teal-400 mb-3">CHAPTER 03</div>
              <h2 className="text-6xl font-semibold tracking-tighter mb-8">Technical Expertise</h2>
              
              <p className="text-lg text-white/70 max-w-sm">
                A diverse skill set combining analytical thinking, programming proficiency, and modern data science tools.
              </p>
              
              <div className="mt-16 flex flex-wrap gap-3">
                {Object.keys(skills).map(cat => (
                  <div key={cat} className="px-4 py-2 text-xs border border-white/20 rounded-3xl text-white/60">
                    {cat}
                  </div>
                ))}
              </div>
            </div>

            <div className="md:w-7/12">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {Object.entries(skills).map(([category, skillList], idx) => (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.07 }}
                    viewport={{ once: true }}
                    className="glass p-8 rounded-3xl"
                  >
                    <div className="font-semibold mb-7 flex items-center gap-3 text-lg">
                      {category === "Programming" && <Code2 className="text-teal-400" />}
                      {category === "Data Science" && <Database className="text-teal-400" />}
                      {category === "Visualization" && <BarChart3 className="text-teal-400" />}
                      {category === "ML & AI" && <Brain className="text-teal-400" />}
                      {category === "Databases & Tools" && <Database className="text-teal-400" />}
                      {category}
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {skillList.map((skill, index) => (
                        <span 
                          key={index}
                          className="inline-block text-sm px-5 py-2 bg-white/5 hover:bg-white/10 rounded-2xl transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 border-t border-white/10 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <div className="uppercase text-xs tracking-[3px] text-teal-400 mb-2">CHAPTER 04</div>
              <h2 className="text-6xl font-semibold tracking-tighter">Featured Projects</h2>
            </div>
            <a href="#" className="hidden md:flex items-center gap-2 text-sm group">
              VIEW ALL WORK 
              <div className="transition group-hover:translate-x-1">→</div>
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -12 }}
                onClick={() => setSelectedProject(project)}
                className="group bg-[#111] rounded-3xl overflow-hidden cursor-pointer border border-white/5 hover:border-white/20 transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-all group-hover:scale-110 duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/80"></div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="font-semibold text-2xl tracking-tight mb-1">{project.title}</div>
                    <div className="text-sm text-white/70 line-clamp-2">{project.description}</div>
                  </div>
                  
                  <div className="absolute top-6 right-6 w-9 h-9 bg-black/70 backdrop-blur rounded-2xl flex items-center justify-center border border-white/30 group-hover:bg-teal-600 group-hover:border-teal-400 transition-all">
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>

                <div className="px-8 py-7 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech, i) => (
                    <span key={i} className="text-xs px-4 py-1 bg-white/5 rounded-3xl text-white/70">{tech}</span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="text-xs px-4 py-1 bg-white/5 rounded-3xl text-white/70">+{project.technologies.length - 3}</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT MODAL */}
      {selectedProject && (
        <div 
          className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-6"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="max-w-4xl w-full glass rounded-3xl overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className="relative">
              <img 
                src={selectedProject.image} 
                alt={selectedProject.title} 
                className="w-full h-80 object-cover"
              />
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 bg-black/70 text-white px-4 py-2 rounded-2xl text-xs flex items-center gap-1.5 hover:bg-red-500/80"
              >
                CLOSE ✕
              </button>
            </div>
            
            <div className="p-12">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <div className="text-teal-400 text-sm tracking-[1.5px]">{selectedProject.metrics}</div>
                  <h3 className="text-4xl font-semibold tracking-tight mt-2">{selectedProject.title}</h3>
                </div>
              </div>
              
              <p className="text-lg text-white/80 leading-relaxed mb-10">
                {selectedProject.longDescription}
              </p>
              
              <div>
                <div className="uppercase text-xs tracking-widest mb-4 text-white/50">TECHNOLOGIES USED</div>
                <div className="flex flex-wrap gap-3">
                  {selectedProject.technologies.map((tech, index) => (
                    <div key={index} className="px-6 py-3 bg-white/5 rounded-2xl text-sm">
                      {tech}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="border-t border-white/10 px-12 py-8 flex gap-4">
              <button 
                className="flex-1 py-4 rounded-2xl border border-white/30 hover:bg-white/5 flex items-center justify-center gap-2 text-sm font-medium"
                onClick={() => setSelectedProject(null)}
              >
                CLOSE PREVIEW
              </button>
              <a 
                href="https://github.com" 
                target="_blank" 
                className="flex-1 py-4 bg-white text-black rounded-2xl flex items-center justify-center gap-2 font-semibold"
              >
                VIEW ON GITHUB <Github className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      )}

      {/* CONTACT */}
      <section id="contact" className="py-24 border-t border-white/10 bg-[#0a0a0a]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-16">
            <div className="md:col-span-5">
              <div className="uppercase tracking-widest text-xs text-teal-400">CHAPTER 05 • GET IN TOUCH</div>
              <h2 className="text-[56px] leading-none font-semibold tracking-[-2px] mt-4">Let&apos;s build<br />something great.</h2>
              
              <div className="mt-12 space-y-8">
                <a href="mailto:avantikagaur649@gmail.com" className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-teal-500/10 transition-colors">
                    <Mail className="w-6 h-6 text-white/70 group-hover:text-teal-400" />
                  </div>
                  <div>
                    <div className="text-xs text-white/50">EMAIL ME</div>
                    <div className="font-mono text-white/90">avantikagaur649@gmail.com</div>
                  </div>
                </a>

                <a href="https://linkedin.com/in/avantika-gaur" target="_blank" className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-teal-500/10 transition-colors">
                    <Linkedin className="w-6 h-6 text-white/70 group-hover:text-teal-400" />
                  </div>
                  <div>
                    <div className="text-xs text-white/50">CONNECT ON LINKEDIN</div>
                    <div className="font-medium text-white/90">linkedin.com/in/avantika-gaur</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="md:col-span-7">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs tracking-widest text-white/60 mb-3">YOUR NAME</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-transparent border border-white/20 focus:border-white/60 rounded-2xl px-7 py-5 outline-none text-lg placeholder:text-white/30"
                      placeholder="Alex Rivera"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-widest text-white/60 mb-3">EMAIL ADDRESS</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-transparent border border-white/20 focus:border-white/60 rounded-2xl px-7 py-5 outline-none text-lg placeholder:text-white/30"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs tracking-widest text-white/60 mb-3">MESSAGE</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={7}
                    className="w-full bg-transparent border border-white/20 focus:border-white/60 rounded-3xl px-7 py-6 outline-none text-lg placeholder:text-white/30 resize-y min-h-[180px]"
                    placeholder="Hi Avantika, I came across your profile..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="mt-2 w-full py-6 rounded-3xl bg-gradient-to-r from-teal-600 to-sky-500 text-lg font-semibold tracking-wider hover:brightness-110 active:scale-[0.985] transition-all flex items-center justify-center gap-3 disabled:opacity-70"
                >
                  SEND MESSAGE
                  <span className="text-xl -mt-0.5">↗</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-y-8">
          <div className="flex items-center gap-6 text-xs text-white/40">
            <div>© {new Date().getFullYear()} Avantika Gaur</div>
            <div className="hidden md:block">•</div>
            <div>Built with React, TypeScript, Tailwind and Framer Motion</div>
          </div>
          
          <div className="flex items-center gap-8 text-xs">
            <a href="https://linkedin.com/in/avantika-gaur" target="_blank" className="hover:text-white transition">LINKEDIN</a>
            <a href="#" className="hover:text-white transition">GITHUB</a>
            <a href="mailto:avantikagaur649@gmail.com" className="hover:text-white transition">EMAIL</a>
          </div>
          
          <div className="text-[10px] text-white/30 font-mono">MADE IN INDIA 🇮🇳</div>
        </div>
      </footer>

      {/* Success Toast */}
      {isSubmitted && (
        <div className="fixed bottom-8 right-8 z-[200] bg-emerald-600 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in">
          <div className="w-3 h-3 bg-white rounded-full"></div>
          <span>Message sent successfully. Thank you!</span>
        </div>
      )}
    </div>
  );
}

export default App;

