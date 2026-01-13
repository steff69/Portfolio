import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Mail, Phone, MapPin, Linkedin, Github, ChevronRight, Code2, Cloud, Server, Database, Award, Briefcase, GraduationCap, Globe } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const personalInfo = {
    firstName: "Mustapha",
    lastName: "Aouadi",
    title: "Cloud & DevOps Engineer",
    location: "Athens, Greece",
    phone: "+30 694 506 9822",
    email: "Mustapha.aouadi2@gmail.com",
    linkedin: "https://www.linkedin.com/in/mustapha-aouadi-62aab0194/",
    photo: "https://customer-assets.emergentagent.com/job_7a2e5ade-76ec-4d02-8d58-b3aee570c005/artifacts/cjbeuxma_Gemini_Generated_Image_8p7zhx8p7zhx8p7z.png"
  };

  const profile = "Passionate Cloud & DevOps Engineer with strong expertise in CI/CD, containerization, and automation. Motivated to join a team focused on innovation, scalability, and collaboration. Experienced in designing robust cloud infrastructure and implementing automated deployment pipelines.";

  const workExperience = [
    {
      position: "Anti-Financial Crime Analyst",
      company: "N26 Bank",
      location: "Greece",
      period: "Jan 2025 - Sep 2025",
      responsibilities: [
        "Conducting AML investigations and compliance reviews",
        "Analyzing and escalating suspicious activities in collaboration with authorities",
        "Implementing risk assessment procedures and fraud detection strategies"
      ]
    },
    {
      position: "Cloud & DevOps Engineer",
      company: "Tunisair",
      location: "Tunisia",
      period: "Feb 2024 - Feb 2025",
      responsibilities: [
        "Designed and maintained CI/CD pipelines for automated deployments",
        "Implemented Docker containerization and Kubernetes orchestration",
        "Integrated SonarQube, Trivy, Prometheus, and Grafana for security and monitoring",
        "Optimized cloud infrastructure for scalability and cost efficiency"
      ]
    },
    {
      position: "Technical Support Agent (Norton)",
      company: "Teleperformance",
      location: "Greece",
      period: "Sep 2023 - May 2024",
      responsibilities: [
        "Provided helpdesk support for Norton Antivirus customers",
        "Troubleshot technical issues and security concerns",
        "Delivered excellent customer service in a fast-paced environment"
      ]
    },
    {
      position: "FTTH Technician Assistant",
      company: "Advancia Tunisia (Bouygues Telecom)",
      period: "Dec 2019 - Feb 2023",
      responsibilities: [
        "Provided real-time assistance to FTTH technicians",
        "Supported fiber optic installations and network configurations",
        "Ensured quality assurance for telecommunications infrastructure"
      ]
    }
  ];

  const projects = [
    {
      name: "Tunisair Mobile Application",
      period: "Jan 2019 - Jun 2019",
      technologies: ["Flutter", "Dart"],
      description: "Cross-platform mobile application with flight booking and real-time updates for enhanced customer experience"
    },
    {
      name: "E-commerce Application",
      period: "May 2021 - Jun 2021",
      technologies: ["Node.js", "Express.js", "MongoDB", "Angular"],
      description: "Full-stack e-commerce application with secure authentication and shopping cart functionality"
    },
    {
      name: "Vehicle Dealership Website",
      period: "Mar 2018 - Jun 2018",
      technologies: ["HTML5", "CSS3", "AngularJS", "PHP", "MySQL"],
      description: "Complete vehicle dealership website with inventory management and customer portal"
    }
  ];

  const skills = {
    "Cloud Platforms": [
      { name: "AWS", category: "cloud" },
      { name: "Microsoft Azure", category: "cloud" }
    ],
    "Containerization & Orchestration": [
      { name: "Docker", category: "container" },
      { name: "Kubernetes", category: "container" }
    ],
    "CI/CD & DevOps": [
      { name: "Jenkins", category: "cicd" },
      { name: "Azure Pipelines", category: "cicd" }
    ],
    "Monitoring & Observability": [
      { name: "Prometheus", category: "monitoring" },
      { name: "Grafana", category: "monitoring" }
    ],
    "Programming Languages": [
      { name: "Java", category: "lang" },
      { name: "JavaScript", category: "lang" },
      { name: "Python", category: "lang" },
      { name: "Bash", category: "lang" },
      { name: "C#", category: "lang" },
      { name: "C++", category: "lang" },
      { name: "PHP", category: "lang" },
      { name: "HTML5", category: "lang" },
      { name: "CSS3", category: "lang" }
    ],
    "Frameworks & Libraries": [
      { name: ".NET", category: "framework" },
      { name: "Spring Boot", category: "framework" },
      { name: "Spring Security", category: "framework" },
      { name: "Angular", category: "framework" },
      { name: "Express.js", category: "framework" }
    ],
    "Databases": [
      { name: "MySQL", category: "db" },
      { name: "PostgreSQL", category: "db" },
      { name: "MongoDB", category: "db" }
    ],
    "Virtualization": [
      { name: "VMware", category: "virtualization" },
      { name: "Hyper-V", category: "virtualization" },
      { name: "VirtualBox", category: "virtualization" }
    ],
    "Security & Testing": [
      { name: "SonarQube", category: "security" },
      { name: "Trivy", category: "security" },
      { name: "OWASP", category: "security" }
    ],
    "Networking": [
      { name: "VLANs", category: "network" },
      { name: "Subnetting", category: "network" },
      { name: "NAT", category: "network" },
      { name: "ACLs", category: "network" },
      { name: "DNS", category: "network" },
      { name: "DHCP", category: "network" },
      { name: "VPN", category: "network" }
    ],
    "Systems & Servers": [
      { name: "Linux", category: "system" },
      { name: "Windows Server", category: "system" },
      { name: "Active Directory", category: "system" }
    ],
    "Automation & IaC": [
      { name: "Ansible", category: "automation" },
      { name: "PowerShell", category: "automation" },
      { name: "Bash Scripting", category: "automation" }
    ]
  };

  const education = [
    {
      degree: "Computer Engineering Degree (Cloud Computing)",
      institution: "ESPRIT School of Engineering",
      location: "Tunis, Tunisia",
      period: "2020 - 2024"
    },
    {
      degree: "Bachelor Degree in Computer Networks and Telecommunications",
      institution: "University of Sciences",
      location: "Bizerte, Tunisia",
      period: "2015 - 2019"
    }
  ];

  const certifications = [
    "CCNA Security",
    "AWS Cloud Practitioner",
    "NVIDIA Deep Learning",
    "B2 French",
    "B2 English"
  ];

  const languages = [
    { name: "Arabic", level: "Native" },
    { name: "French", level: "Fluent" },
    { name: "English", level: "Fluent" },
    { name: "Italian", level: "Basic" }
  ];

  return (
    <div className="portfolio-container">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-xl font-bold text-white">
              {personalInfo.firstName} <span className="text-cyan-400">{personalInfo.lastName}</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              {['home', 'about', 'experience', 'projects', 'skills', 'education', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`text-sm font-medium transition-colors capitalize hover:text-cyan-400 ${
                    activeSection === section ? 'text-cyan-400' : 'text-gray-300'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-20">
        <div className="container mx-auto px-6 py-20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="flex-1 space-y-6">
              <div className="inline-block">
                <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 px-4 py-2 text-sm">
                  Available for Opportunities
                </Badge>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                Hi, I'm <span className="text-cyan-400">{personalInfo.firstName}</span>
              </h1>
              <p className="text-3xl md:text-4xl font-semibold text-gray-300">
                {personalInfo.title}
              </p>
              <p className="text-lg text-gray-400 max-w-2xl leading-relaxed">
                Specializing in Cloud Infrastructure, CI/CD Pipelines, and Container Orchestration
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button 
                  onClick={() => scrollToSection('contact')}
                  className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-6 text-lg rounded-lg transition-all duration-300 hover:scale-105"
                >
                  Get in Touch
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  onClick={() => scrollToSection('projects')}
                  variant="outline"
                  className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 px-8 py-6 text-lg rounded-lg transition-all duration-300"
                >
                  View Projects
                </Button>
              </div>
            </div>
            <div className="flex-1 flex justify-center md:justify-end">
              <div className="relative">
                <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-3xl"></div>
                <img 
                  src={personalInfo.photo} 
                  alt={`${personalInfo.firstName} ${personalInfo.lastName}`}
                  className="relative w-80 h-80 md:w-96 md:h-96 rounded-full object-cover border-4 border-cyan-500/30 shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-800">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6 flex items-center gap-3">
              <Code2 className="text-cyan-400" />
              About Me
            </h2>
            <div className="bg-slate-900 rounded-xl p-8 border border-slate-700">
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                {profile}
              </p>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                With a strong foundation in Computer Engineering and specialization in Cloud Computing, I bring hands-on experience in building and maintaining enterprise-level infrastructure. My expertise spans from containerization with Docker and Kubernetes to implementing robust CI/CD pipelines using Jenkins and Azure DevOps.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                I'm passionate about automation, security best practices, and monitoring solutions. Having worked across different industries including aviation and fintech, I understand the importance of reliable, scalable systems that meet both technical and business requirements.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="flex items-start gap-3">
                  <MapPin className="text-cyan-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-400 text-sm">Location</p>
                    <p className="text-white font-medium">{personalInfo.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Globe className="text-cyan-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-400 text-sm">Languages</p>
                    <p className="text-white font-medium">{languages.map(l => l.name).join(', ')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-slate-900">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-white mb-12 flex items-center gap-3">
            <Briefcase className="text-cyan-400" />
            Work Experience
          </h2>
          <div className="max-w-5xl mx-auto space-y-6">
            {workExperience.map((job, index) => (
              <Card key={index} className="bg-slate-800 border-slate-700 hover:border-cyan-500/50 transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <CardTitle className="text-2xl text-white">{job.position}</CardTitle>
                    <Badge variant="outline" className="text-cyan-400 border-cyan-500/30 w-fit">
                      {job.period}
                    </Badge>
                  </div>
                  <CardDescription className="text-gray-400 text-lg">
                    {job.company} • {job.location}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {job.responsibilities.map((resp, idx) => (
                      <li key={idx} className="text-gray-300 flex items-start gap-2">
                        <ChevronRight className="text-cyan-400 mt-1 flex-shrink-0 h-4 w-4" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-slate-800">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-white mb-12 flex items-center gap-3">
            <Server className="text-cyan-400" />
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <Card key={index} className="bg-slate-900 border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-xl text-white">{project.name}</CardTitle>
                  <CardDescription className="text-gray-400">{project.period}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <Badge key={idx} className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-slate-900">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-white mb-12 flex items-center gap-3">
            <Cloud className="text-cyan-400" />
            Technical Skills
          </h2>
          <div className="max-w-6xl mx-auto space-y-8">
            {Object.entries(skills).map(([category, skillList], index) => (
              <div key={index}>
                <h3 className="text-2xl font-semibold text-white mb-4">{category}</h3>
                <div className="flex flex-wrap gap-3">
                  {skillList.map((skill, idx) => (
                    <Badge 
                      key={idx} 
                      className="bg-slate-800 text-gray-300 border-slate-700 hover:border-cyan-500/50 hover:text-cyan-400 px-4 py-2 text-sm transition-all duration-300"
                    >
                      {skill.name}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section id="education" className="py-20 bg-slate-800">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-white mb-12 flex items-center gap-3">
            <GraduationCap className="text-cyan-400" />
            Education & Certifications
          </h2>
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-6">Education</h3>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <Card key={index} className="bg-slate-900 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-lg text-white">{edu.degree}</CardTitle>
                      <CardDescription className="text-gray-400">
                        {edu.institution} • {edu.location}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Badge variant="outline" className="text-cyan-400 border-cyan-500/30">
                        {edu.period}
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
                <Award className="text-cyan-400" />
                Certifications
              </h3>
              <div className="bg-slate-900 border border-slate-700 rounded-xl p-6">
                <ul className="space-y-3">
                  {certifications.map((cert, index) => (
                    <li key={index} className="text-gray-300 flex items-center gap-3">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <h3 className="text-2xl font-semibold text-white mb-6 mt-8 flex items-center gap-2">
                <Globe className="text-cyan-400" />
                Languages
              </h3>
              <div className="bg-slate-900 border border-slate-700 rounded-xl p-6">
                <div className="grid grid-cols-2 gap-4">
                  {languages.map((lang, index) => (
                    <div key={index}>
                      <p className="text-white font-medium">{lang.name}</p>
                      <p className="text-gray-400 text-sm">{lang.level}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-900">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">Let's Connect</h2>
            <p className="text-gray-400 text-lg mb-12">
              Interested in working together? Feel free to reach out!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <a 
                href={`mailto:${personalInfo.email}`}
                className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105"
              >
                <Mail className="text-cyan-400 mx-auto mb-3 h-8 w-8" />
                <p className="text-gray-400 text-sm mb-1">Email</p>
                <p className="text-white font-medium">{personalInfo.email}</p>
              </a>
              <a 
                href={`tel:${personalInfo.phone}`}
                className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105"
              >
                <Phone className="text-cyan-400 mx-auto mb-3 h-8 w-8" />
                <p className="text-gray-400 text-sm mb-1">Phone</p>
                <p className="text-white font-medium">{personalInfo.phone}</p>
              </a>
              <a 
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105"
              >
                <Linkedin className="text-cyan-400 mx-auto mb-3 h-8 w-8" />
                <p className="text-gray-400 text-sm mb-1">LinkedIn</p>
                <p className="text-white font-medium">Connect on LinkedIn</p>
              </a>
            </div>
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-8">
              <p className="text-gray-400 text-lg">
                Based in <span className="text-cyan-400 font-medium">{personalInfo.location}</span>
              </p>
              <p className="text-gray-400 mt-2">
                Open to remote opportunities and international collaborations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-8 border-t border-slate-800">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-400">
            © 2025 {personalInfo.firstName} {personalInfo.lastName}. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Built with React & Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;