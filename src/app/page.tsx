
import Image from "next/image";
import { cacheLife } from "next/cache";
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowUpRight,
  Code2,
  Mail,
  Palette,
  Monitor,
  Smartphone,
  Database,
  Layers,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

const skills = [
  {
    title: "Frontend Development",
    icon: Monitor,
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    icon: Code2,
    items: ["Node.js", "Express.js", "PHP", "Python", "Django", "REST APIs"],
  },
  {
    title: "Database & Tools",
    icon: Database,
    items: ["MySQL", "Firebase", "Firestore", "Git", "GitHub", "VS Code"],
  },
  {
    title: "UI/UX Design",
    icon: Palette,
    items: ["Figma", "Wireframing", "Prototyping", "Photoshop", "Illustrator", "Google Stitch AI"],
  },
];

const projects = [
  {
    number: "01",
    title: "SafariNest",
    category: "Web Application · Academic Group Project",
    description:
      "An AI-powered safari booking and wildlife recognition platform designed for Yala National Park, with safari reservations, wildlife features and recommendation capabilities.",
    contribution:
      "Contributed to frontend development, booking workflows and platform implementation.",
    technologies: ["Next.js", "Node.js", "Firebase", "Python", "FastAPI"],
    icon: Layers,
  },
  {
    number: "02",
    title: "MaintainMate",
    category: "Mobile Application · Academic Project",
    description:
      "A mobile application for organizing maintenance records of vehicles, home appliances and everyday essentials.",
    contribution:
      "Worked on the maintenance history screen, including category and date filters.",
    technologies: ["React Native", "Expo", "TypeScript"],
    icon: Smartphone,
  },
  {
    number: "03",
    title: "LegalEase",
    category: "Web Application · Academic Group Project",
    description:
      "A legal service management system designed to connect clients, lawyers and administrators through a centralized platform.",
    contribution:
      "Participated in developing the web application and its user management features.",
    technologies: ["React", "Vite", "Tailwind CSS", "PHP", "MySQL"],
    icon: Code2,
  },
  {
    number: "04",
    title: "GarageGo",
    category: "Web Application · Academic Group Project",
    description:
      "A garage management application designed to support garage operations and mechanic-related management.",
    contribution:
      "Focused on the Mechanic Management module.",
    technologies: ["Python", "Django", "Django REST Framework", "MySQL"],
    icon: Database,
  },
];

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export default function Home() {
  return (
    <main>
      {/* Navigation */}
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#09090b]/85 backdrop-blur-xl">
        <nav className="container flex min-h-[72px] items-center justify-between gap-4">
          <a href="#home" className="text-xl font-bold tracking-tight">
            Chathura<span className="text-indigo-400">.</span>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {["Home", "About", "Skills", "Projects", "Design", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="nav-link"
                >
                  {item}
                </a>
              )
            )}
          </div>

          <a href="#contact" className="primary-button !px-4 !py-2.5">
            Let&apos;s Talk <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="container flex min-h-screen items-center pt-28 pb-16"
      >
        <div className="grid w-full items-center gap-12 md:grid-cols-[1.3fr_0.7fr]">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              Computer Science & Technology Undergraduate
            </div>

            <p className="mb-4 text-lg text-zinc-400">
              Hello, I&apos;m
            </p>

            <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
              Chathura
              <br />
              <span className="gradient-text">Bandara.</span>
            </h1>

            <h2 className="mt-6 text-xl font-semibold text-zinc-200 sm:text-2xl">
              Aspiring Full-Stack Developer
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-zinc-400">
              I enjoy building web applications, solving problems through
              technology and creating meaningful digital experiences.
              I&apos;m also interested in UI/UX design and developing
              user-friendly interfaces.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#projects" className="primary-button">
                Explore My Work <ArrowUpRight size={17} />
              </a>

              <a href="/cv.pdf" download className="secondary-button">
                Download CV <ArrowDownToLine size={17} />
              </a>
            </div>

            <div className="mt-12 flex items-center gap-5 text-zinc-400">
              <span className="text-sm">Find me on</span>
              <a
                href="https://github.com/ChaMaa2001"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chathura Bandara on GitHub"
                className="transition hover:text-white"
              >
                <FaGithub size={21} />
              </a>
              <a
                href="https://www.linkedin.com/in/jmcmbandara/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chathura Bandara on LinkedIn"
                className="transition hover:text-white"
              >
                <FaLinkedin size={21} />
              </a>
              <a
                href="mailto:chathura12bandara@gmail.com"
                aria-label="Email chathura12bandara@gmail.com"
                className="transition hover:text-white"
              >
                <Mail size={21} />
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[340px]">
            <div className="relative">
              <div className="absolute -inset-5 rounded-full bg-gradient-to-br from-indigo-600/30 to-blue-500/20 blur-3xl" />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-950 via-zinc-900 to-blue-950">
                <Image
                  src="/profile.jpg"
                  alt="Chathura Bandara"
                  fill
                  sizes="(max-width: 768px) 340px, 340px"
                  preload
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#09090b]/65 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-lg font-semibold">Chathura Bandara</p>
                  <p className="text-sm text-zinc-300">
                    Developer & Creative Thinker
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-5 rounded-xl border border-white/10 bg-[#18181f] p-4 shadow-xl">
                <Code2 className="text-indigo-400" size={28} />
                <p className="mt-2 text-xs font-medium text-zinc-300">
                  Code & Design
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section border-t border-white/5">
        <div className="container">
          <p className="section-label">01 / About Me</p>
          <h2 className="section-title">
            A little about <span className="gradient-text">me.</span>
          </h2>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <p className="section-description">
              I&apos;m a Computer Science and Technology undergraduate at
              Uva Wellassa University of Sri Lanka, interested in software
              development and modern technologies.
              <br /><br />
              Through academic and group projects, I&apos;ve gained experience
              working with frontend development, backend technologies,
              databases and mobile application development.
            </p>

            <p className="section-description">
              Alongside development, I enjoy UI/UX design, creating
              interfaces and exploring ways to improve user experiences.
              I&apos;m continuously learning and looking forward to gaining
              practical industry experience through an internship.
            </p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section border-t border-white/5">
        <div className="container">
          <p className="section-label">02 / My Skills</p>
          <h2 className="section-title">
            Technologies I <span className="gradient-text">work with.</span>
          </h2>
          <p className="section-description">
            Technologies and tools I&apos;ve worked with through my academic
            projects and personal learning.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {skills.map((group) => {
              const Icon = group.icon;

              return (
                <div key={group.title} className="surface p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-lg bg-indigo-500/10 p-3">
                      <Icon className="text-indigo-400" size={23} />
                    </div>
                    <h3 className="text-lg font-semibold">
                      {group.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="skill-tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section border-t border-white/5">
        <div className="container">
          <p className="section-label">03 / Featured Work</p>
          <h2 className="section-title">
            Projects I&apos;ve <span className="gradient-text">worked on.</span>
          </h2>
          <p className="section-description">
            A selection of academic projects that helped me develop
            practical software engineering skills.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {projects.map((project) => {
              const Icon = project.icon;

              return (
                <article
                  key={project.number}
                  className="surface project-card flex flex-col p-6"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-sm font-semibold text-indigo-400">
                      PROJECT {project.number}
                    </span>
                    <Icon className="text-zinc-500" size={26} />
                  </div>

                  <p className="text-xs font-medium text-zinc-500">
                    {project.category}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-zinc-400">
                    {project.description}
                  </p>

                  <div className="mt-4 rounded-lg bg-white/[0.03] p-3">
                    <p className="text-xs font-semibold text-indigo-300">
                      MY CONTRIBUTION
                    </p>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">
                      {project.contribution}
                    </p>
                  </div>

                  <div className="mt-auto pt-6">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="skill-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* UI/UX Design */}
      <section id="design" className="section border-t border-white/5">
        <div className="container">
          <p className="section-label">04 / Creative Side</p>
          <h2 className="section-title">
            UI/UX <span className="gradient-text">Design.</span>
          </h2>
          <p className="section-description">
            I also enjoy designing clean and intuitive interfaces.
            My design interests include wireframing, prototyping and
            creating user-friendly digital experiences.
          </p>

          <div className="surface mt-8 flex flex-col items-start gap-5 p-7 sm:flex-row sm:items-center">
            <div className="rounded-xl bg-indigo-500/10 p-4">
              <Palette size={34} className="text-indigo-400" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">
                Design with purpose.
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-7 text-zinc-400">
                Exploring UI/UX design with Figma, Adobe Photoshop,
                Illustrator and Google Stitch AI. Selected design
                projects and prototypes will be added here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Resume */}
      <section id="resume" className="section border-t border-white/5">
        <div className="container">
          <div className="surface flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center">
            <div>
              <p className="section-label">05 / Resume</p>
              <h2 className="mt-3 text-3xl font-bold">
                Interested in my background?
              </h2>
              <p className="mt-3 text-sm leading-7 text-zinc-400">
                Download my resume to learn more about my education,
                technical skills and project experience.
              </p>
            </div>

            <a href="/cv.pdf" download className="primary-button shrink-0">
              Download Resume <ArrowDownToLine size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section border-t border-white/5">
        <div className="container text-center">
          <p className="section-label">06 / Get In Touch</p>
          <h2 className="section-title">
            Let&apos;s work <span className="gradient-text">together.</span>
          </h2>
          <p className="section-description mx-auto">
            I&apos;m interested in Full-Stack Development and UI/UX Design
            internship opportunities. Feel free to connect with me.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="mailto:chathura12bandara@gmail.com" className="primary-button">
              <Mail size={17} /> Contact Me
            </a>
            <a href="#home" className="secondary-button">
              Back to Top <ArrowDown className="rotate-180" size={17} />
            </a>
          </div>

          <div className="mt-10 flex justify-center gap-6 text-sm text-zinc-400">
            <a
              href="https://www.linkedin.com/in/jmcmbandara/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/ChaMaa2001"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              GitHub
            </a>
            <a
              href="mailto:chathura12bandara@gmail.com"
              className="transition hover:text-white"
            >
              chathura12bandara@gmail.com
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-7">
        <div className="container flex flex-col items-center justify-between gap-3 text-center sm:flex-row">
          <p className="text-sm text-zinc-500">
            © <CopyrightYear /> Chathura Bandara.
            All rights reserved.
          </p>
          <p className="text-sm text-zinc-500">
            Designed & Built with Next.js
          </p>
        </div>
      </footer>
    </main>
  );
}
