import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Instagram, 
  Facebook, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Download, 
  Send, 
  Code, 
  Heart, 
  ArrowUp, 
  Menu, 
  X,
  Database,
  ShoppingCart,
  Tasks,
  Hospital
} from 'lucide-react';

// Particle Canvas Component
const ParticleCanvas = () => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        ctx.fillStyle = `rgba(102, 126, 234, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const initParticles = () => {
      particlesRef.current = [];
      for (let i = 0; i < 50; i++) {
        particlesRef.current.push(new Particle());
      }
    };

    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particlesRef.current.forEach(particle => {
        particle.update();
        particle.draw();
      });

      particlesRef.current.forEach((a, index) => {
        particlesRef.current.slice(index + 1).forEach(b => {
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.strokeStyle = `rgba(102, 126, 234, ${0.2 * (1 - distance / 100)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        });
      });

      animationRef.current = requestAnimationFrame(animateParticles);
    };

    resizeCanvas();
    initParticles();
    animateParticles();

    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
};

// Skills Carousel Component
const SkillsCarousel = () => {
  const [currentRotation, setCurrentRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [currentX, setCurrentX] = useState(0);
  const [isAutoRotating, setIsAutoRotating] = useState(false);
  const containerRef = useRef(null);
  const autoRotateRef = useRef(null);
  const inactivityRef = useRef(null);

  const skills = [
    { icon: 'html5', name: 'HTML5', desc: 'Semantic markup', color: '#E34F26' },
    { icon: 'css3', name: 'CSS3', desc: 'Responsive design', color: '#1572B6' },
    { icon: 'javascript', name: 'JavaScript', desc: 'Interactive functionality', color: '#F7DF1E' },
    { icon: 'java', name: 'Java', desc: 'Object-oriented programming', color: '#007396' },
    { icon: 'php', name: 'PHP', desc: 'Backend development', color: '#777BB4' },
    { icon: 'database', name: 'MySQL', desc: 'Database management', color: '#4479A1' },
    { icon: 'react', name: 'React', desc: 'Modern frontend', color: '#61DAFB' },
  ];

  const cardCount = skills.length;
  const anglePerCard = 360 / cardCount;

  const updateRotation = useCallback((newRotation) => {
    setCurrentRotation(newRotation);
  }, []);

  const rotateTo = useCallback((index) => {
    updateRotation(-index * anglePerCard);
  }, [anglePerCard, updateRotation]);

  const startAutoRotate = useCallback(() => {
    if (autoRotateRef.current) clearInterval(autoRotateRef.current);
    autoRotateRef.current = setInterval(() => {
      if (!isDragging) {
        setCurrentRotation(prev => prev - 0.2);
      }
    }, 50);
    setIsAutoRotating(true);
  }, [isDragging]);

  const stopAutoRotate = useCallback(() => {
    if (autoRotateRef.current) {
      clearInterval(autoRotateRef.current);
      autoRotateRef.current = null;
    }
    setIsAutoRotating(false);
  }, []);

  const resetInactivityTimer = useCallback(() => {
    stopAutoRotate();
    if (inactivityRef.current) clearTimeout(inactivityRef.current);
    inactivityRef.current = setTimeout(startAutoRotate, 3000);
  }, [stopAutoRotate, startAutoRotate]);

  useEffect(() => {
    resetInactivityTimer();
    return () => {
      stopAutoRotate();
      if (inactivityRef.current) clearTimeout(inactivityRef.current);
    };
  }, [resetInactivityTimer, stopAutoRotate]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.clientX);
    setCurrentX(e.clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setCurrentX(e.clientX);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const diff = currentX - startX;
    const newRotation = currentRotation + diff * 0.5;
    const snapAngle = Math.round(newRotation / anglePerCard) * anglePerCard;
    updateRotation(snapAngle);
    resetInactivityTimer();
  };

  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
    setCurrentX(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    setCurrentX(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const diff = currentX - startX;
    const newRotation = currentRotation + diff * 0.5;
    const snapAngle = Math.round(newRotation / anglePerCard) * anglePerCard;
    updateRotation(snapAngle);
    resetInactivityTimer();
  };

  const getCardStyle = (index) => {
    const angle = index * anglePerCard;
    return {
      transform: `rotateY(${angle}deg) translateZ(350px)`,
    };
  };

  const getActiveIndex = () => {
    let activeIndex = Math.round((-currentRotation / anglePerCard) % cardCount);
    return ((activeIndex % cardCount) + cardCount) % cardCount;
  };

  const activeIndex = getActiveIndex();

  return (
    <div className="w-full max-w-6xl mx-auto px-8">
      <div 
        ref={containerRef}
        className="relative h-[450px] flex justify-center cursor-grab active:cursor-grabbing"
        style={{ perspective: '1000px' }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div 
          className="relative w-[300px] h-[400px] transition-transform duration-800"
          style={{ 
            transformStyle: 'preserve-3d',
            transform: `rotateY(${currentRotation + (isDragging ? (currentX - startX) * 0.5 : 0)}deg)`
          }}
        >
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="absolute w-[280px] h-[360px] left-[10px] top-[20px] rounded-[20px] cursor-pointer"
              style={{
                ...getCardStyle(index),
                transformStyle: 'preserve-3d',
                zIndex: Math.round(100 - Math.abs(((index * anglePerCard - currentRotation) % 360 + 360) % 360 - 180))
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (index === activeIndex) {
                  updateRotation(currentRotation - 180);
                } else {
                  rotateTo(index);
                }
                resetInactivityTimer();
              }}
            >
              <div className="absolute inset-0 rounded-[20px] overflow-hidden z-[-2]">
                <div 
                  className="absolute w-[150%] h-[150%] top-[-25%] left-[-25%]"
                  style={{
                    backgroundImage: 'conic-gradient(transparent 0deg, transparent 90deg, #667eea 90deg, #764ba2 180deg, transparent 180deg, transparent 270deg, #667eea 270deg, #764ba2 360deg)',
                    animation: 'spin 4s linear infinite'
                  }}
                />
                <div className="absolute inset-[5px] bg-[#07182E] rounded-[15px]" />
              </div>
              <div className="absolute inset-[5px] w-[calc(100%-10px)] h-[calc(100%-10px)] bg-[#07182E] rounded-[15px] flex flex-col items-center justify-center z-[1] p-5">
                <div 
                  className="text-6xl mb-5"
                  style={{
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  {skill.icon === 'html5' && <i className="fab fa-html5" />}
                  {skill.icon === 'css3' && <i className="fab fa-css3-alt" />}
                  {skill.icon === 'javascript' && <i className="fab fa-js" />}
                  {skill.icon === 'java' && <i className="fab fa-java" />}
                  {skill.icon === 'php' && <i className="fab fa-php" />}
                  {skill.icon === 'database' && <Database size={64} />}
                  {skill.icon === 'react' && <i className="fab fa-react" />}
                </div>
                <h3 className="text-2xl text-white mb-2">{skill.name}</h3>
                <p className="text-white/70 text-center">{skill.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="flex justify-center gap-4 mt-8">
        {skills.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              rotateTo(index);
              resetInactivityTimer();
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 border-2 border-transparent ${
              index === activeIndex 
                ? 'bg-[#667eea] shadow-[0_0_20px_#667eea]' 
                : 'bg-white/30 hover:bg-white/60 hover:scale-125'
            }`}
          />
        ))}
      </div>
      
      <p className="text-center mt-5 text-white/50 text-sm">
        Click any card to rotate • Drag to spin • Auto-rotates when idle
      </p>
    </div>
  );
};

// Testimonials Component
const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  
  const testimonials = [
    {
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      text: "Darvin delivered an exceptional website that exceeded our expectations. His attention to detail and technical skills are impressive.",
      name: "Sarah Johnson",
      role: "CEO, TechStart Inc."
    },
    {
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      text: "Professional, responsive, and incredibly talented. The e-commerce platform he built increased our sales by 40%.",
      name: "Michael Chen",
      role: "Owner, Digital Store"
    },
    {
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      text: "Working with Darvin was a breeze. He understood our requirements perfectly and delivered on time.",
      name: "Emily Rodriguez",
      role: "Marketing Director"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className="max-w-3xl mx-auto">
      {testimonials.map((testimonial, index) => (
        <div
          key={index}
          className={`bg-[#1a1a1a] p-12 rounded-[20px] border border-white/10 text-center ${
            index === current ? 'block animate-fadeIn' : 'hidden'
          }`}
        >
          <img 
            src={testimonial.image} 
            alt={testimonial.name}
            className="w-24 h-24 rounded-full mx-auto mb-6 border-[3px] border-[#667eea]"
          />
          <p className="italic text-[#a0a0a0] mb-6 text-xl leading-relaxed">
            "{testimonial.text}"
          </p>
          <h4 className="text-[#667eea] mb-1">{testimonial.name}</h4>
          <small className="text-[#888]">{testimonial.role}</small>
        </div>
      ))}
      
      <div className="flex justify-center gap-2 mt-8">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-colors duration-300 ${
              index === current ? 'bg-[#667eea]' : 'bg-white/20 hover:bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

// Counter Component
const Counter = ({ target, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                setCount(target);
                clearInterval(timer);
              } else {
                setCount(Math.ceil(current));
              }
            }, 30);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
};

// Main App Component
const App = () => {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState({ success: '', error: '', submitting: false });
  const [typingText, setTypingText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = ['Web Developer', 'PHP Developer', 'React Developer', 'Full Stack Developer'];

  // Preloader
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  // Scroll handling
  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollProgress(scrolled);
      setScrolled(winScroll > 50);
      setShowBackToTop(winScroll > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Typing effect
  useEffect(() => {
    const currentRole = roles[roleIndex];
    
    const timeout = setTimeout(() => {
      if (isDeleting) {
        setTypingText(currentRole.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
      } else {
        setTypingText(currentRole.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
      }

      let typeSpeed = isDeleting ? 50 : 100;

      if (!isDeleting && charIndex === currentRole.length) {
        typeSpeed = 2000;
        setIsDeleting(true);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setRoleIndex(prev => (prev + 1) % roles.length);
        typeSpeed = 500;
      }

      // Adjust timing based on state changes
      if ((isDeleting && charIndex > 0) || (!isDeleting && charIndex < currentRole.length)) {
        // Continue with current speed
      }
    }, isDeleting ? 50 : charIndex === roles[roleIndex].length ? 2000 : 100);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex, roles]);

  // Close menu on escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ ...formStatus, submitting: true, error: '', success: '' });

    // Simulate API call
    setTimeout(() => {
      if (formData.name && formData.email && formData.message) {
        setFormStatus({
          success: "Message sent successfully! I'll get back to you soon.",
          error: '',
          submitting: false
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFormStatus({
          success: '',
          error: 'Please fill in all fields.',
          submitting: false
        });
      }
    }, 1000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#certificates', label: 'Certificates' },
    { href: '#contact', label: 'Contact' },
  ];

  const projects = [
    {
      icon: <ShoppingCart size={48} />,
      title: 'E-Commerce Platform',
      desc: 'Full-stack online shopping platform with payment integration and admin dashboard.',
      tags: ['PHP', 'MySQL', 'JavaScript']
    },
    {
      icon: <Tasks size={48} />,
      title: 'Task Management App',
      desc: 'Collaborative task manager with real-time updates and team features.',
      tags: ['React', 'Node.js']
    },
    {
      icon: <Hospital size={48} />,
      title: 'Hospital Management System',
      desc: 'Complete patient records and appointment scheduling system.',
      tags: ['Java', 'MySQL']
    }
  ];

  const certificates = [
    { icon: <span className="fab fa-google text-2xl" />, title: 'Google IT Support', desc: 'Professional Certificate • 2023' },
    { icon: <span className="fab fa-microsoft text-2xl" />, title: 'Azure Fundamentals', desc: 'AZ-900 • 2023' },
    { icon: <Code size={24} />, title: 'Web Development Bootcamp', desc: 'Udemy • 2022' }
  ];

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#0a0a0a] flex items-center justify-center z-[99999]">
        <div className="w-16 h-16 border-[3px] border-transparent border-t-[#667eea] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen overflow-x-hidden font-sans">
      {/* Scroll Progress */}
      <div 
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-[#667eea] to-[#764ba2] z-[10000] transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Navigation */}
      <nav className={`fixed w-full top-0 z-[1000] border-b border-white/10 transition-all duration-300 ${
        scrolled ? 'py-3 bg-[#0a0a0a]/98' : 'py-5 bg-[#0a0a0a]/95 backdrop-blur-md'
      }`}>
        <div className="max-w-[1400px] mx-auto px-8 flex justify-between items-center">
          <div className="text-3xl font-bold bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent cursor-pointer">
            Darvin.
          </div>
          
          <ul className={`fixed md:static top-0 right-0 h-screen md:h-auto w-[70%] md:w-auto bg-[#0a0a0a] md:bg-transparent flex flex-col md:flex-row items-center justify-center md:justify-end gap-8 md:gap-10 transition-all duration-300 ${
            menuOpen ? 'right-0' : '-right-full md:right-0'
          }`}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a 
                  href={link.href}
                  className="text-[#a0a0a0] hover:text-white font-medium relative transition-colors duration-300 after:content-[''] after:absolute after:bottom-[-5px] after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-[#667eea] after:to-[#764ba2] after:transition-all after:duration-300 hover:after:w-full"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button 
            className="md:hidden z-[1001] flex flex-col gap-1.5"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`w-6 h-0.5 bg-white rounded transition-transform duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-6 h-0.5 bg-white rounded transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-0.5 bg-white rounded transition-transform duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Menu Overlay */}
      {menuOpen && (
        <div 
          className="fixed inset-0 bg-black/80 z-[998] md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Hero Section */}
      <section id="home" className="min-h-screen w-full flex items-center relative pt-20">
        <ParticleCanvas />
        <div className="max-w-[1400px] mx-auto px-8 w-full relative z-[1]">
          <div className="grid md:grid-cols-2 gap-16 items-center min-h-[calc(100vh-160px)]">
            <div className="text-center md:text-left">
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4">
                Hi,<br />I'm <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">Darvin</span>
              </h1>
              <div className="text-3xl md:text-4xl text-[#a0a0a0] mb-6 h-12">
                {typingText}
                <span className="animate-pulse">|</span>
              </div>
              <p className="text-[#a0a0a0] mb-8 text-lg max-w-lg mx-auto md:mx-0">
                Passionate about creating beautiful and functional web experiences. Specialized in modern web technologies and database management.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a 
                  href="#contact" 
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white font-semibold flex items-center justify-center gap-2 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(102,126,234,0.4)] transition-all duration-300"
                >
                  <Send size={18} /> Hire Me
                </a>
                <a 
                  href="resume.pdf" 
                  download
                  className="px-8 py-4 rounded-full border-2 border-[#667eea] text-white font-semibold flex items-center justify-center gap-2 hover:bg-[#667eea] transition-all duration-300"
                >
                  <Download size={18} /> Download CV
                </a>
              </div>
            </div>
            
            <div className="flex justify-center items-center">
              <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
                <div className="absolute inset-[-10px] rounded-full bg-gradient-to-r from-[#667eea] to-[#764ba2] animate-spin" style={{ animationDuration: '4s' }} />
                <div className="absolute inset-[-5px] rounded-full bg-gradient-to-r from-[#764ba2] to-[#667eea] animate-spin opacity-70" style={{ animationDirection: 'reverse', animationDuration: '3s' }} />
                <img 
                  src="mypicture.jpg" 
                  alt="Darvin's Photo"
                  className="w-full h-full object-cover rounded-full border-[5px] border-[#0a0a0a] relative z-[1]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24">
        <div className="max-w-[1400px] mx-auto px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">
            About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="relative w-[280px] h-[360px] md:w-[350px] md:h-[450px] mx-auto rounded-[20px] bg-[#0a0a0a] flex items-center justify-center overflow-hidden">
              <div 
                className="absolute w-[150%] h-[150%] animate-spin z-[-2]"
                style={{
                  backgroundImage: 'conic-gradient(transparent 0deg, transparent 90deg, #667eea 90deg, #764ba2 180deg, transparent 180deg, transparent 270deg, #667eea 270deg, #764ba2 360deg)'
                }}
              />
              <div className="absolute inset-[5px] bg-[#07182E] rounded-[15px] z-[-1]" />
              <img 
                src="mypicture.jpg" 
                alt="Profile"
                className="absolute inset-[5px] w-[calc(100%-10px)] h-[calc(100%-10px)] object-cover rounded-[15px] z-[1]"
              />
            </div>
            
            <div>
              <h3 className="text-3xl mb-4 text-[#667eea]">Who I Am</h3>
              <p className="text-[#a0a0a0] mb-6 leading-relaxed text-lg">
                I'm <strong className="text-white">DARVIN JOHN</strong>, a passionate web developer with a love for creating beautiful and functional websites. I specialize in full-stack development and enjoy turning complex problems into simple, elegant solutions.
              </p>
              <p className="text-[#a0a0a0] mb-8 leading-relaxed text-lg">
                With expertise in modern web technologies including HTML, CSS, JavaScript, PHP, Java, React, and MySQL, I strive to deliver high-quality work that exceeds expectations.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/5 p-8 rounded-[15px] text-center border border-white/10 hover:-translate-y-1 hover:border-[#667eea] hover:shadow-[0_10px_30px_rgba(102,126,234,0.2)] transition-all duration-300">
                  <h4 className="text-4xl text-[#667eea] inline"><Counter target={2} /></h4>
                  <span className="text-2xl text-[#764ba2]">+</span>
                  <p className="text-[#888] mt-2">Years College</p>
                </div>
                <div className="bg-white/5 p-8 rounded-[15px] text-center border border-white/10 hover:-translate-y-1 hover:border-[#667eea] hover:shadow-[0_10px_30px_rgba(102,126,234,0.2)] transition-all duration-300">
                  <h4 className="text-4xl text-[#667eea] inline"><Counter target={5} /></h4>
                  <span className="text-2xl text-[#764ba2]">+</span>
                  <p className="text-[#888] mt-2">Projects Completed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-[#1a1a1a]">
        <div className="max-w-[1400px] mx-auto px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">
            Experience & Education
          </h2>
          
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#667eea] to-[#764ba2] transform md:-translate-x-1/2" />
            
            {[
              { date: '2023 - Present', title: 'BS Information Technology', desc: 'Nueva Ecija University of Science and Technology' },
              { date: '2022 - 2023', title: 'Freelance Web Developer', desc: 'Self-Employed - Built responsive websites for local businesses' },
              { date: '2021 - 2022', title: 'Computer System Servicing', desc: 'Senior High School - TechVoc Track (With Honors)' }
            ].map((item, index) => (
              <div 
                key={index}
                className={`relative pl-16 md:pl-0 py-8 ${index % 2 === 0 ? 'md:pr-[50%] md:text-right' : 'md:pl-[50%] md:text-left'}`}
              >
                <div className={`absolute left-0 md:left-1/2 top-10 w-5 h-5 bg-[#667eea] rounded-full border-4 border-[#0a0a0a] transform md:-translate-x-1/2`} />
                <div className="bg-[#0a0a0a] p-6 rounded-[15px] border border-white/10">
                  <span className="text-[#667eea] text-sm block mb-2">{item.date}</span>
                  <h4 className="text-white text-lg mb-1">{item.title}</h4>
                  <p className="text-[#a0a0a0]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-[#0a0a0a]">
        <div className="max-w-[1400px] mx-auto px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">
            My Skills
          </h2>
          <SkillsCarousel />
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-[#1a1a1a]">
        <div className="max-w-[1400px] mx-auto px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">
            Featured Projects
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index}
                className="bg-[#0a0a0a] rounded-[20px] overflow-hidden border border-white/10 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(102,126,234,0.2)] hover:border-[#667eea] transition-all duration-300 group"
              >
                <div className="h-56 bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center text-white text-6xl relative">
                  {project.icon}
                  <div className="absolute inset-0 bg-black/80 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a href="#" className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#667eea] hover:scale-110 transition-transform">
                      <ExternalLink size={20} />
                    </a>
                    <a href="#" className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#667eea] hover:scale-110 transition-transform">
                      <Github size={20} />
                    </a>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl mb-2">{project.title}</h3>
                  <p className="text-[#a0a0a0] text-sm mb-4">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="px-3 py-1 bg-[#667eea]/20 text-[#667eea] rounded-full text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-[#0a0a0a]">
        <div className="max-w-[1400px] mx-auto px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">
            What Clients Say
          </h2>
          <Testimonials />
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-24 bg-[#1a1a1a]">
        <div className="max-w-[1400px] mx-auto px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">
            Certificates & Achievements
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certificates.map((cert, index) => (
              <div 
                key={index}
                className="bg-[#0a0a0a] p-8 rounded-[15px] border border-white/10 flex items-center gap-6 hover:border-[#667eea] hover:translate-x-2 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-[15px] flex items-center justify-center text-white shrink-0">
                  {cert.icon}
                </div>
                <div>
                  <h4 className="text-white mb-1">{cert.title}</h4>
                  <p className="text-[#888] text-sm">{cert.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-[#0a0a0a]">
        <div className="max-w-[1400px] mx-auto px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">
            Get In Touch
          </h2>
          
          <div className="grid md:grid-cols-2 gap-16">
            <div className="flex flex-col gap-6">
              {[
                { icon: <Mail size={24} />, title: 'Email', value: 'djohnbanan@email.com', href: 'mailto:djohnbanan@email.com' },
                { icon: <Phone size={24} />, title: 'Phone', value: '+63 985 0345 730', href: 'tel:+639850345730' },
                { icon: <MapPin size={24} />, title: 'Location', value: 'San Antonio, Nueva Ecija, Philippines', href: 'https://maps.google.com/?q=Santa+Barbara+San+Antonio+Nueva+Ecija' },
                { icon: <Facebook size={24} />, title: 'Facebook', value: 'Follow my profile', href: 'https://facebook.com/darvin', color: '#1877F2' }
              ].map((item, index) => (
                <a 
                  key={index}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-5 p-6 bg-[#1a1a1a] rounded-[15px] border border-white/10 hover:border-[#667eea] hover:translate-x-2 hover:bg-[#667eea]/10 transition-all duration-300 group"
                >
                  <div 
                    className="w-12 h-12 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-xl flex items-center justify-center text-white shrink-0"
                    style={item.color ? { background: item.color } : {}}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white mb-1">{item.title}</h4>
                    <p className="text-[#a0a0a0] text-sm">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
            
            <div className="bg-[#1a1a1a] p-10 rounded-[20px] border border-white/10">
              {formStatus.success && (
                <div className="p-4 rounded-[10px] mb-6 text-center bg-[#2ecc71]/20 text-[#2ecc71] border border-[#2ecc71]">
                  {formStatus.success}
                </div>
              )}
              {formStatus.error && (
                <div className="p-4 rounded-[10px] mb-6 text-center bg-[#e74c3c]/20 text-[#e74c3c] border border-[#e74c3c]">
                  {formStatus.error}
                </div>
              )}
              
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <input 
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Your Name"
                    required
                    className="w-full px-6 py-4 bg-[#0a0a0a] border border-white/10 rounded-[10px] text-white placeholder:text-[#666] focus:outline-none focus:border-[#667eea] transition-colors"
                  />
                </div>
                <div>
                  <input 
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="Your Email"
                    required
                    className="w-full px-6 py-4 bg-[#0a0a0a] border border-white/10 rounded-[10px] text-white placeholder:text-[#666] focus:outline-none focus:border-[#667eea] transition-colors"
                  />
                </div>
                <div>
                  <textarea 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Your Message"
                    required
                    rows={5}
                    className="w-full px-6 py-4 bg-[#0a0a0a] border border-white/10 rounded-[10px] text-white placeholder:text-[#666] focus:outline-none focus:border-[#667eea] transition-colors resize-y"
                  />
                </div>
                <button 
                  type="submit"
                  disabled={formStatus.submitting}
                  className="w-full py-4 bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-full text-white font-semibold flex items-center justify-center gap-2 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(102,126,234,0.4)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {formStatus.submitting ? (
                    <><span className="animate-spin">⟳</span> Sending...</>
                  ) : (
                    <><Send size={18} /> Send Message</>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] border-t border-white/10 pt-12 pb-4">
        <div className="max-w-[1400px] mx-auto px-8 text-center">
          <div className="flex flex-col items-center gap-8">
            <div className="text-3xl font-bold bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">
              Darvin.
            </div>
            
            <div className="flex gap-4">
              {[Github, Linkedin, Twitter, Instagram, Facebook].map((Icon, index) => (
                <a 
                  key={index}
                  href="#"
                  className="w-12 h-12 rounded-full bg-[#0a0a0a] border border-white/10 flex items-center justify-center text-white hover:bg-[#667eea] hover:-translate-y-1 transition-all duration-300"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
            
            <div className="flex flex-wrap gap-8 justify-center">
              {['Home', 'About', 'Projects', 'Contact'].map((link) => (
                <a 
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-[#a0a0a0] hover:text-[#667eea] transition-colors"
                >
                  {link}
                </a>
              ))}
              <a href="resume.pdf" download className="text-[#a0a0a0] hover:text-[#667eea] transition-colors">
                Download CV
              </a>
            </div>
            
            <div className="w-full pt-8 border-t border-white/10 text-[#888]">
              <p>&copy; 2024 Darvin John. All rights reserved.</p>
              <p className="mt-2 flex items-center justify-center gap-2">
                <Code size={16} /> with <Heart size={16} className="text-[#e74c3c]" /> in Philippines
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 w-12 h-12 rounded-full bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white flex items-center justify-center shadow-[0_5px_20px_rgba(102,126,234,0.3)] transition-all duration-300 z-[999] ${
          showBackToTop ? 'opacity-100 visible' : 'opacity-0 invisible'
        } hover:-translate-y-1`}
      >
        <ArrowUp size={20} />
      </button>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
};

export default App;