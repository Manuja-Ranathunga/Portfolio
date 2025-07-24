"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Moon, Sun, Menu, X, ChevronUp, Download, Mail, Phone, MapPin, Github, Linkedin, CheckCircle, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [formStatus, setFormStatus] = useState<null | "success" | "error">(null)
  const [formMessage, setFormMessage] = useState("")

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300)

      // Update active section based on scroll position
      const sections = ["home", "about", "projects", "skills", "education", "certifications", "leadership", "contact"]
      const current = sections.find((section) => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) setActiveSection(current)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setMobileMenuOpen(false)
  }

  const toggleTheme = () => {
    setDarkMode(!darkMode)
  }

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ]

  const projects = [
    {
      title: "Nanoprocessor Design (VHDL)",
      description:
        "Designed and simulated a basic nanoprocessor architecture using VHDL, including register bank, ALU, instruction decoder, and program ROM.",
      technologies: ["VHDL", "Vivado", "Basys 3 Board"],
      github: "https://github.com/Manuja-Ranathunga/Nanoprocessor-Design.git",
    },
    {
      title: "Vision-Guided Robot",
      description:
        "Built a robot with Arduino and Raspberry Pi integrated with computer vision for autonomous navigation in the Sri Lankan Robotic Challenge 2025.",
      technologies: ["Arduino", "Raspberry Pi", "OpenCV", "Python", "Embedded Systems"],
      github: "#",
    },
  ]

  const skills = {
    "Programming Languages": ["Java", "Python", "C++", "JavaScript", "PHP"],
    "Web Development": ["HTML", "CSS", "JavaScript", "React", "Node.js"],
    Databases: ["MySQL"],
    "Hardware & Robotics": ["Arduino", "VHDL", "Raspberry Pi"],
    "Soft Skills": ["Creativity", "Teamwork", "Innovative Thinking"],
  }

  const education = [
    {
      institution: "University of Moratuwa",
      degree: "BSc (Hons) in Computer Science and Engineering",
      period: "2024 – Present",
      details: "Expected Graduation: 2028",
    },
    {
      institution: "Bandaranayake College, Gampaha",
      degree: "G.C.E Advanced Level 2022(2023)",
      period: "2022-2023",
      details: "3A passes | Z-score: 2.2668 | District Rank: 41 | Island Rank: 504",
    },
    {
      institution: "Bandaranayake College, Gampaha",
      degree: "G.C.E Ordinary Level 2019",
      period: "2019",
      details: "8A passes & 1B pass",
    },
    {
      institution: "Aquinas College of Higher Studies",
      degree: "Diploma in English Language and Literature",
      period: "2023",
      details: "",
    },
  ]

  const leadership = [
    "Member – Sasnaka Sansada (2024 – Present)",
    "Member – Mora Hiking Club (2024 – Present)",
    "Volunteer – IEEE (2025 – Present)",
  ]

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${darkMode ? "dark bg-slate-900 text-white" : "bg-white text-slate-900"}`}
    >
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${darkMode ? "bg-slate-900/95" : "bg-white/95"} backdrop-blur-sm border-b ${darkMode ? "border-slate-800" : "border-slate-200"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent"
            >
              Manuja Ranathunga
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-teal-500 ${
                    activeSection === item.id ? "text-teal-500" : darkMode ? "text-gray-200" : "text-gray-700"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <Button onClick={toggleTheme} variant="ghost" size="sm" className="p-2">
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            </div>

            {/* Mobile Navigation */}
            <div className="md:hidden flex items-center space-x-2">
              <Button onClick={toggleTheme} variant="ghost" size="sm" className="p-2">
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
              <Button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} variant="ghost" size="sm" className="p-2">
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={`md:hidden ${darkMode ? "bg-slate-900" : "bg-white"} border-t ${darkMode ? "border-slate-800" : "border-slate-200"}`}
            >
              <div className="px-4 py-2 space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`block w-full text-left px-3 py-2 text-sm font-medium transition-colors duration-200 hover:text-teal-500 ${
                      activeSection === item.id ? "text-teal-500" : darkMode ? "text-gray-200" : "text-gray-700"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className={`absolute inset-0 bg-gradient-to-br ${darkMode ? "from-slate-900 via-blue-900/20 to-teal-900/20" : "from-blue-50 via-white to-teal-50"}`}
          />
          {/* Floating particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute w-2 h-2 ${darkMode ? "bg-teal-400/30" : "bg-teal-500/20"} rounded-full`}
              animate={{
                x: [0, 100, 0],
                y: [0, -100, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 10 + i * 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className={`text-4xl md:text-6xl font-bold mb-4 ${darkMode ? "text-gray-100" : "text-gray-900"}`}
              >
                <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                  Manuja Ranathunga
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xl md:text-2xl font-medium mb-4 text-teal-600"
              >
                CS Undergrad | AI, Web Development & Computer Architecture Enthusiast
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className={`text-lg mb-8 ${darkMode ? "text-gray-200" : "text-gray-700"}`}
              >
                Designing intelligent systems, building innovative web apps, and exploring how computers work at their
                core.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="flex flex-wrap gap-4 justify-center lg:justify-start"
              >
                <Button
                  className="bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  onClick={() => window.open("https://github.com/Manuja-Ranathunga", "_blank")}
                >
                  <Github className="w-4 h-4 mr-2" />
                  GitHub
                </Button>
                <Button
                  className="bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  onClick={() => window.open("https://www.linkedin.com/in/manuja-mathiesha-624408304", "_blank")}
                >
                  <Linkedin className="w-4 h-4 mr-2" />
                  LinkedIn
                </Button>
                <Button
                  variant="outline"
                  className={`transition-all duration-300 hover:scale-105 ${
                    darkMode
                      ? "bg-transparent border-slate-600 text-gray-200 hover:bg-slate-700 hover:border-slate-500"
                      : "bg-transparent border-slate-300 text-gray-700 hover:bg-slate-50 hover:border-slate-400"
                  }`}
                  onClick={() => window.open("/assets/documents/cv.pdf", "_blank")}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download CV
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex justify-center"
            >
              <div className="relative">
                <div
                  className={`w-80 h-80 rounded-full ${darkMode ? "bg-gradient-to-br from-blue-600/20 to-teal-500/20" : "bg-gradient-to-br from-blue-100 to-teal-100"} flex items-center justify-center`}
                >
                  <img
                    src="/assets/images/me.jpg"
                    alt="Manuja Mathiesha"
                    className="w-72 h-72 rounded-full object-cover shadow-2xl hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-20 ${darkMode ? "bg-slate-800/50" : "bg-slate-50"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? "text-gray-100" : "text-gray-900"}`}>
              About Me
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto rounded-full" />
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className=""
            >
              <p className={`text-lg leading-relaxed ${darkMode ? "text-gray-200" : "text-gray-700"}`}>
                I am <span className="font-semibold text-teal-600">Manuja Ranathunga</span>, a second-year Computer Science and Engineering undergraduate at the University of Moratuwa, Sri Lanka. I am deeply passionate about <span className="font-semibold text-blue-600">Artificial Intelligence</span>, <span className="font-semibold text-blue-600">Web Development</span>, and <span className="font-semibold text-blue-600">Computer Architecture design</span>.
              </p>
              <p className={`text-lg leading-relaxed mt-4 ${darkMode ? "text-gray-200" : "text-gray-700"}`}>
                Some of my key projects include designing a custom nanoprocessor using VHDL and building a vision-guided robot with Arduino and Raspberry Pi for robotics competitions.
              </p>
              <p className={`text-lg leading-relaxed mt-4 ${darkMode ? "text-gray-200" : "text-gray-700"}`}>
                Outside academics, I love hiking in nature, reading novels, swimming, and watching movies.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? "text-gray-100" : "text-gray-900"}`}>
              Projects
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card
                  className={`transition-all duration-300 hover:scale-105 ${
                    darkMode
                      ? "bg-slate-800 border-slate-700 hover:shadow-2xl hover:shadow-white/10"
                      : "bg-white border-slate-200 hover:shadow-2xl hover:shadow-black/20"
                  }`}
                >
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-3 text-blue-600">{project.title}</h3>
                    <p className={`mb-4 ${darkMode ? "text-gray-200" : "text-gray-700"}`}>{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge
                          key={techIndex}
                          variant="secondary"
                          className="bg-teal-100 text-teal-800 hover:bg-teal-200 transition-colors duration-200"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        className={`transition-all duration-300 hover:scale-105 ${
                          darkMode
                            ? "bg-transparent border-slate-600 text-gray-200 hover:bg-slate-700 hover:border-slate-500"
                            : "bg-transparent border-slate-300 text-gray-700 hover:bg-slate-50 hover:border-slate-400"
                        }`}
                        onClick={() => window.open(project.github, "_blank")}
                      >
                        <Github className="w-4 h-4 mr-2" />
                        GitHub
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`py-20 ${darkMode ? "bg-slate-800/50" : "bg-slate-50"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? "text-gray-100" : "text-gray-900"}`}>
              Skills
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, skillList], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  className={`transition-all duration-300 hover:scale-105 ${
                    darkMode
                      ? "bg-slate-800 border-slate-700 hover:shadow-2xl hover:shadow-white/10"
                      : "bg-white border-slate-200 hover:shadow-2xl hover:shadow-black/20"
                  }`}
                >
                  <CardContent className="p-6">
                    <h3 className={`text-lg font-bold mb-4 text-blue-600`}>{category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {skillList.map((skill, skillIndex) => (
                        <Badge
                          key={skillIndex}
                          variant="outline"
                          className={`transition-all duration-300 hover:scale-105 ${
                            darkMode
                              ? "text-gray-200 border-slate-600 hover:bg-teal-600 hover:text-white hover:border-teal-500"
                              : "text-gray-800 border-slate-300 hover:bg-teal-100 hover:text-teal-800 hover:border-teal-500"
                          }`}
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? "text-gray-100" : "text-gray-900"}`}>
              Education
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto rounded-full" />
          </motion.div>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  className={`transition-all duration-300 hover:scale-105 ${
                    darkMode
                      ? "bg-slate-800 border-slate-700 hover:shadow-2xl hover:shadow-white/10"
                      : "bg-white border-slate-200 hover:shadow-2xl hover:shadow-black/20"
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                      <h3 className="text-xl font-bold text-blue-600">{edu.institution}</h3>
                      <span className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-lg font-medium mb-2">{edu.degree}</p>
                    {edu.details && <p className={`${darkMode ? "text-gray-200" : "text-gray-700"}`}>{edu.details}</p>}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className={`py-20 ${darkMode ? "bg-slate-800/50" : "bg-slate-50"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? "text-gray-100" : "text-gray-900"}`}>
              Certifications
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto rounded-full" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <Card
              className={`transition-all duration-300 hover:scale-105 ${
                darkMode
                  ? "bg-slate-800 border-slate-700 hover:shadow-2xl hover:shadow-white/10"
                  : "bg-white border-slate-200 hover:shadow-2xl hover:shadow-black/20"
              }`}
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🏆</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Sri Lankan Robotic Challenge (2025)</h3>
                <p className={`${darkMode ? "text-gray-200" : "text-gray-700"}`}>
                  Electronic Club of University of Moratuwa
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Leadership Section */}
      <section id="leadership" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? "text-gray-100" : "text-gray-900"}`}>
              Leadership & Activities
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {leadership.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  className={`transition-all duration-300 hover:scale-105 ${
                    darkMode
                      ? "bg-slate-800 border-slate-700 hover:shadow-2xl hover:shadow-white/10"
                      : "bg-white border-slate-200 hover:shadow-2xl hover:shadow-black/20"
                  }`}
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-xl">👥</span>
                    </div>
                    <p className="font-medium">{activity}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-20 ${darkMode ? "bg-slate-800/50" : "bg-slate-50"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? "text-gray-100" : "text-gray-900"}`}>
              Get In Touch
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto rounded-full" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-teal-500" />
                  <span className={`${darkMode ? "text-gray-200" : "text-gray-700"}`}>+94 70 313 1717</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-teal-500" />
                  <span className={`${darkMode ? "text-gray-200" : "text-gray-700"}`}>manujamatheeshabc@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-teal-500" />
                  <span className={`${darkMode ? "text-gray-200" : "text-gray-700"}`}>Gampaha, Sri Lanka</span>
                </div>
              </div>

              <div className="flex space-x-4 mt-8">
                <Button
                  variant="outline"
                  size="lg"
                  className={`transition-all duration-300 hover:scale-110 ${
                    darkMode
                      ? "bg-transparent border-slate-600 text-gray-200 hover:bg-slate-700 hover:border-slate-500"
                      : "bg-transparent border-slate-300 text-gray-700 hover:bg-slate-50 hover:border-slate-400"
                  }`}
                  onClick={() => window.open("https://github.com/Manuja-Ranathunga", "_blank")}
                >
                  <Github className="w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className={`transition-all duration-300 hover:scale-110 ${
                    darkMode
                      ? "bg-transparent border-slate-600 text-gray-200 hover:bg-slate-700 hover:border-slate-500"
                      : "bg-transparent border-slate-300 text-gray-700 hover:bg-slate-50 hover:border-slate-400"
                  }`}
                  onClick={() => window.open("https://www.linkedin.com/in/manuja-mathiesha-624408304", "_blank")}
                >
                  <Linkedin className="w-5 h-5" />
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className={`${darkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
                <CardContent className="p-6">
                  <form
                    className="space-y-4"
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setFormStatus(null);
                      setFormMessage("");
                      const form = e.target as HTMLFormElement;
                      const formData = new FormData(form);
                      try {
                        const response = await fetch("https://formspree.io/f/movljowp", {
                          method: "POST",
                          body: formData,
                          headers: {
                            Accept: "application/json",
                          },
                        });
                        const data = await response.json();
                        if (response.ok) {
                          setFormStatus("success");
                          setFormMessage("Your message has been sent successfully!");
                          form.reset();
                        } else {
                          setFormStatus("error");
                          setFormMessage(data?.error || "Something went wrong. Please try again later.");
                        }
                      } catch (error) {
                        setFormStatus("error");
                        setFormMessage("Something went wrong. Please try again later.");
                      }
                    }}
                  >
                    <input type="hidden" name="_subject" value="New message from portfolio contact form" />
                    <div>
                      <Input name="name" placeholder="Your Name" className="transition-all duration-300 focus:scale-105" required />
                    </div>
                    <div>
                      <Input
                        name="email"
                        type="email"
                        placeholder="Your Email"
                        className="transition-all duration-300 focus:scale-105"
                        required
                      />
                    </div>
                    <div>
                      <Textarea
                        name="message"
                        placeholder="Your Message"
                        rows={5}
                        className="transition-all duration-300 focus:scale-105"
                        required
                      />
                    </div>
                    {/* Status message above the button */}
                    {(formStatus === "success" || formStatus === "error") && (
                      <div
                        className={`w-full flex items-center justify-between px-4 py-3 mb-2 rounded-lg font-medium shadow-md transition-all duration-300
                          ${formStatus === "success"
                            ? "bg-green-500/90 border border-green-600 text-white hover:bg-green-600/95 scale-105 hover:shadow-lg animate-bounce-in"
                            : "bg-red-500/90 border border-red-600 text-white hover:bg-red-600/95 scale-105 hover:shadow-lg animate-bounce-in"}
                        `}
                        tabIndex={0}
                      >
                        <span>{formMessage}</span>
                        {formStatus === "success" ? (
                          <CheckCircle className="w-5 h-5 ml-2 text-white flex-shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 ml-2 text-white flex-shrink-0" />
                        )}
                      </div>
                    )}
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
                    >
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 border-t ${darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
              © 2025 Manuja Ranathunga. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => scrollToSection("home")}
                className="text-sm hover:text-teal-500"
              >
                Home
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => scrollToSection("about")}
                className="text-sm hover:text-teal-500"
              >
                About
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => scrollToSection("contact")}
                className="text-sm hover:text-teal-500"
              >
                Contact
              </Button>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 p-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
