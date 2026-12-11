
import { motion } from "framer-motion";
import {
  Mail,
  ArrowUpRight,
  Code2,
  Download,
  GraduationCap,
  MapPin,
  ExternalLink,
  Sparkles
} from "lucide-react";
import "./App.css";

const profile = {
  name: "Brindha D.",
  email: "brindhabtech522@gmail.com",
  phone: "8838174046",
  location: "Tamil Nadu, India",
  github: "https://github.com/brindha43",
  linkedin: "https://www.linkedin.com/in/brindha-d-1289b13b4",
  leetcode: "https://leetcode.com/u/VDER5kHWcH"
};

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Node.js",
  "MongoDB",
  "MySQL",
  "Python",
  "Git",
  "GitHub"
];

const projects = [
  {
    number: "01",
    title: "Expense Tracker",
    category: "Full Stack Development",
    description:
      "A personal expense management application to record income and expenses, monitor financial activities and view spending summaries.",
    tech: "React • JavaScript • Web Development",
    link: "https://expense-tracker-brindha43.vercel.app/",
    status: "LIVE PROJECT"
  },
  {
    number: "02",
    title: "AI Career Assistant",
    category: "AI + Full Stack Development",
    description:
      "An AI-powered career assistant designed to help users explore suitable career paths, understand skill requirements and receive personalized career guidance.",
    tech: "React • Python • Machine Learning • LLM API",
    link: "",
    status: "IN PROGRESS"
  },
  {
    number: "03",
    title: "Developer Portfolio",
    category: "Personal Project",
    description:
      "An interactive animated portfolio website showcasing my profile, technical skills, projects and development journey.",
    tech: "React • Framer Motion • CSS",
    link: "#home",
    status: "CURRENT PROJECT"
  }
];

const internships = [
  {
    role: "Full Stack Developer Intern",
    company: "Novitech"
  },
  {
    role: "Web Development Intern",
    company: "Codebind Technology"
  }
];

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          BRINDHA D<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <ArrowUpRight size={16} />
        </a>
      </nav>

      <main>

        {/* HERO SECTION */}
        <section className="hero" id="home">

          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >

            <p className="eyebrow">
              <span className="status-dot"></span>
              OPEN TO OPPORTUNITIES
            </p>

            <p className="intro-text">Hello, I'm</p>

            <h1>
              Brindha <span>D.</span>
            </h1>

            <h2>
              Full Stack Developer
              <br />
              <span>Building Digital Experiences.</span>
            </h2>

            <p className="hero-description">
              B.Tech Information Technology graduate and aspiring
              Full Stack Developer passionate about creating
              responsive web applications, AI-powered solutions
              and practical digital experiences.
            </p>

            <div className="hero-actions">

              <a href="#projects" className="gold-button">
                Explore My Work
                <ArrowUpRight size={18} />
              </a>

              <a
                href="/assets/Brindha-Resume.pdf"
                download
                className="outline-button"
              >
                <Download size={17} />
                Download Resume
              </a>

            </div>

            <div className="social-links">

              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub <ExternalLink size={13} />
              </a>

              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <ExternalLink size={13} />
              </a>

              <a href={profile.leetcode} target="_blank" rel="noreferrer">
                LeetCode <ExternalLink size={13} />
              </a>

              <a href={`mailto:${profile.email}`}>
                <Mail size={19} />
              </a>

            </div>

          </motion.div>

          {/* PROFILE PHOTO */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2 }}
          >

            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>

            <div className="profile-circle">
              <img
                src="/assets/IMG_20261015_104633.jpeg"
                alt="Brindha D"
                className="profile-image"
              />
            </div>

            <div className="floating-card card-one">
              <span>01</span> Frontend
            </div>

            <div className="floating-card card-two">
              <span>02</span> Backend
            </div>

            <div className="floating-card card-three">
              <span>03</span> Python & AI
            </div>

          </motion.div>

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line"></span>
            <span>01 / 06</span>
          </div>

        </section>

        {/* ABOUT SECTION */}
        <section className="about section" id="about">

          <p className="section-label">01 — ABOUT ME</p>

          <h2>
            Passionate about technology.
            <br />
            <span>Driven by creativity.</span>
          </h2>

          <p className="about-description">
            I'm Brindha D., a B.Tech Information Technology graduate
            with a foundation in frontend and backend web development.
            I am familiar with React.js, Node.js, MongoDB and MySQL.
            I enjoy transforming ideas into practical applications,
            exploring AI technologies, learning new skills and
            solving programming challenges.
          </p>

          <div className="about-stats">

            <div>
              <strong>Full Stack</strong>
              <span>Development</span>
            </div>

            <div>
              <strong>React.js</strong>
              <span>Frontend</span>
            </div>

            <div>
              <strong>Node.js</strong>
              <span>Backend</span>
            </div>

          </div>

        </section>

        {/* SKILLS SECTION */}
        <section className="skills section" id="skills">

          <p className="section-label">02 — MY EXPERTISE</p>

          <h2>
            Technical <span>Skills.</span>
          </h2>

          <p className="section-description">
            Technologies and tools I have learned and continue to develop.
          </p>

          <div className="skills-grid">

            {skills.map((skill, index) => (
              <motion.div
                className="skill-card"
                key={skill}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
              >
                <Code2 size={20} />
                <span>{skill}</span>
              </motion.div>
            ))}

          </div>

        </section>

        {/* PROJECTS SECTION */}
        <section className="projects section" id="projects">

          <p className="section-label">03 — SELECTED WORK</p>

          <h2>
            Featured <span>Projects.</span>
          </h2>

          <div className="projects-grid">

            {projects.map((project, index) => (
              <motion.article
                className="project-card"
                key={project.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >

                <div className="project-top">
                  <span>{project.number}</span>
                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <p className="project-category">
                  {project.category}
                </p>

                <h3>
                  {project.title === "AI Career Assistant" && (
                    <Sparkles
                      size={19}
                      style={{
                        display: "inline",
                        marginRight: "8px",
                        color: "#d6ad60",
                        verticalAlign: "middle"
                      }}
                    />
                  )}
                  {project.title}
                </h3>

                <p className="project-description">
                  {project.description}
                </p>

                <p className="project-tech">
                  {project.tech}
                </p>

                {project.link && (
                  <a
                    href={project.link}
                    target={
                      project.link.startsWith("http")
                        ? "_blank"
                        : undefined
                    }
                    rel="noreferrer"
                    className="project-link"
                  >
                    View Project <ArrowUpRight size={17} />
                  </a>
                )}

              </motion.article>
            ))}

          </div>

        </section>

        {/* INTERNSHIP SECTION */}
        <section className="section experience" id="experience">

          <p className="section-label">04 — PROFESSIONAL JOURNEY</p>

          <h2>
            Internship <span>Experience.</span>
          </h2>

          <div className="experience-grid">

            {internships.map((item, index) => (
              <motion.div
                className="experience-card"
                key={item.company}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
              >
                <span>0{index + 1}</span>
                <h3>{item.role}</h3>
                <p>{item.company}</p>
              </motion.div>
            ))}

          </div>

        </section>

        {/* EDUCATION SECTION */}
        <section className="section education" id="education">

          <p className="section-label">05 — ACADEMIC BACKGROUND</p>

          <h2>
            My <span>Education.</span>
          </h2>

          <div className="education-card">

            <GraduationCap size={35} />

            <div>
              <h3>Bachelor of Technology</h3>
              <p>Information Technology</p>
              <strong>Thangavelu Engineering College</strong>
            </div>

            <div className="cgpa">
              <span>CGPA</span>
              <strong>7.91</strong>
            </div>

          </div>

        </section>

        {/* CONTACT SECTION */}
        <section className="contact section" id="contact">

          <p className="section-label">06 — GET IN TOUCH</p>

          <h2>
            Let's create something
            <br />
            <span>meaningful.</span>
          </h2>

          <p>
            Interested in opportunities, collaborations or connecting
            with fellow developers? Feel free to reach out.
          </p>

          <div className="contact-details">

            <a href={`mailto:${profile.email}`} className="contact-item">
              <Mail size={20} />
              {profile.email}
            </a>

            <a href={`tel:${profile.phone}`} className="contact-item">
              <span>☎</span>
              {profile.phone}
            </a>

            <p className="contact-item">
              <MapPin size={20} />
              {profile.location}
            </p>

          </div>

          <a
            href={`mailto:${profile.email}?subject=Portfolio%20Enquiry`}
            className="gold-button"
          >
            Say Hello <ArrowUpRight size={18} />
          </a>

        </section>

      </main>

      {/* FOOTER */}
      <footer>

        <a href="#home" className="logo">
          BRINDHA D<span>.</span>
        </a>

        <p>© 2026 Brindha D. All rights reserved.</p>

        <a href="#home">
          Back to top ↑
        </a>

      </footer>

    </div>
  );
}

export default App;
