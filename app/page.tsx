"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
  Sparkles
} from "lucide-react";
import { FormEvent, useState } from "react";
import { MotionSection } from "@/components/motion-section";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  education,
  experience,
  highlights,
  metrics,
  principles,
  profile,
  projects,
  skillGroups,
  summary
} from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 }
};

function ParticleField() {
  const particles = Array.from({ length: 24 }, (_, index) => ({
    id: index,
    left: `${(index * 37) % 100}%`,
    top: `${(index * 53) % 100}%`,
    delay: (index % 8) * 0.35,
    duration: 4 + (index % 5)
  }));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="grid-mask absolute inset-0 opacity-60" />
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute h-1 w-1 rounded-full bg-primary/60 shadow-[0_0_18px_rgba(34,211,238,0.8)]"
          style={{ left: particle.left, top: particle.top }}
          animate={{ y: [0, -18, 0], opacity: [0.25, 0.9, 0.25] }}
          transition={{ duration: particle.duration, delay: particle.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function HeroSection() {
  const socialLinks = [
    { href: profile.github, label: "GitHub", icon: Github },
    { href: profile.linkedin, label: "LinkedIn", icon: Linkedin },
    { href: `mailto:${profile.email}`, label: "Email", icon: Mail }
  ];

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-28">
      <ParticleField />
      <div className="absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[linear-gradient(110deg,rgba(34,211,238,0.16),rgba(168,85,247,0.12),rgba(16,185,129,0.08))] blur-3xl" />
      <div className="container relative grid min-h-[calc(100vh-7rem)] items-center gap-10 pb-16 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12 } }
          }}
          initial="hidden"
          animate="show"
          className="max-w-4xl"
        >
          <motion.div variants={fadeUp}>
            <Badge className="mb-5 border-primary/25 bg-primary/10 text-primary">
              <Sparkles className="mr-2 h-3.5 w-3.5" />
              Available for impactful engineering work
            </Badge>
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-5xl font-semibold tracking-normal md:text-7xl lg:text-8xl">
            {profile.name}
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-5 max-w-3xl text-xl font-medium text-muted-foreground md:text-2xl">
            {profile.title}
          </motion.p>
          <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
            I build polished full-stack products, backend APIs, and AI-aware systems with a focus on clarity,
            performance, and practical impact.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <a href="#projects">
                View Projects <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href={profile.resumePath} download>
                Download Resume <Download className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="#contact">
                Contact Me <Mail className="h-4 w-4" />
              </a>
            </Button>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-7 flex items-center gap-3">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Button key={link.label} asChild variant="ghost" size="icon" aria-label={link.label}>
                  <a href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                    <Icon className="h-5 w-5" />
                  </a>
                </Button>
              );
            })}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass relative mx-auto w-full max-w-md rounded-lg p-5"
        >
          <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
          <div className="relative rounded-lg border border-border/70 bg-background/60 p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Developer console</p>
                <p className="font-mono text-sm text-primary">portfolio.init()</p>
              </div>
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
            </div>
            <div className="space-y-3 font-mono text-sm">
              <p><span className="text-muted-foreground">const</span> role = <span className="text-primary">"Full Stack Developer"</span>;</p>
              <p><span className="text-muted-foreground">stack</span>.ship(["React", "Node", "AI"]);</p>
              <p><span className="text-muted-foreground">deploy</span>.target("Vercel");</p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {metrics.map((metric) => (
                <div key={metric.label} className="rounded-md border border-border bg-secondary/40 p-3 text-center">
                  <p className="text-lg font-semibold text-foreground">{metric.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <MotionSection id="about">
      <div className="container">
        <SectionHeading
          eyebrow="About"
          title="Software with structure, polish, and purpose."
          description="A full-stack profile shaped around backend engineering, AI-powered applications, and scalable systems."
        />
        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="glass">
            <CardContent className="p-6 md:p-8">
              <p className="text-lg leading-8 text-muted-foreground">{summary}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                {highlights.map((item) => (
                  <Badge key={item} className="border-primary/20 bg-primary/10 text-primary">
                    <CheckCircle2 className="mr-2 h-3.5 w-3.5" />
                    {item}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
          <div className="grid gap-5">
            {principles.map((principle) => {
              const Icon = principle.icon;
              return (
                <Card key={principle.title} className="glass">
                  <CardContent className="flex gap-4 p-5">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{principle.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">{principle.text}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}

function ExperienceSection() {
  return (
    <MotionSection id="experience">
      <div className="container">
        <SectionHeading eyebrow="Experience" title="Building in real product environments." />
        <Card className="glass mx-auto max-w-4xl overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400" />
          <CardHeader>
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <BriefcaseBusiness className="h-6 w-6 text-primary" />
                  {experience.company}
                </CardTitle>
                <p className="mt-2 text-muted-foreground">{experience.role}</p>
              </div>
              <Badge className="w-fit border-primary/25 bg-primary/10 text-primary">{experience.duration}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              {experience.bullets.map((bullet) => (
                <div key={bullet} className="flex gap-3 rounded-md border border-border/70 bg-secondary/30 p-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <p className="text-sm leading-6 text-muted-foreground">{bullet}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </MotionSection>
  );
}

function SkillsSection() {
  return (
    <MotionSection id="skills">
      <div className="container">
        <SectionHeading eyebrow="Skills" title="A stack built for practical product work." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Card className="glass h-full transition hover:-translate-y-1 hover:border-primary/35 hover:shadow-glow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-md bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      {group.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <Badge key={skill}>{skill}</Badge>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}

function ProjectsSection() {
  return (
    <MotionSection id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="Projects"
          title="Premium project cards for portfolio storytelling."
          description="Each project highlights product thinking, implementation skill, and a deployment-ready mindset."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
            >
              <Card className="glass group relative h-full overflow-hidden transition hover:border-primary/40 hover:shadow-glow">
                <div className={cn("h-1 bg-gradient-to-r", project.accent)} />
                <div className={cn("absolute inset-x-0 top-0 h-32 bg-gradient-to-b opacity-20 blur-2xl transition group-hover:opacity-35", project.accent)} />
                <CardHeader className="relative">
                  <CardTitle className="min-h-16 text-2xl">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="relative flex h-[calc(100%-7rem)] flex-col">
                  <p className="min-h-28 text-sm leading-7 text-muted-foreground">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                  <div className="mt-auto flex gap-3 pt-7">
                    <Button asChild variant="secondary" size="sm" className="flex-1">
                      <a href={project.liveUrl} aria-label={`${project.title} live demo`}>
                        Live Demo <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="sm" className="flex-1">
                      <a href={project.githubUrl} aria-label={`${project.title} GitHub`}>
                        GitHub <Github className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

function EducationSection() {
  const Icon = education.icon;
  return (
    <MotionSection id="education">
      <div className="container">
        <SectionHeading eyebrow="Education" title="Academic foundation in computer science." />
        <Card className="glass mx-auto max-w-4xl">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
              <div className="flex gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold">{education.school}</h3>
                  <p className="mt-2 text-muted-foreground">{education.degree}</p>
                </div>
              </div>
              <Badge className="w-fit border-primary/25 bg-primary/10 text-primary">{education.duration}</Badge>
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              {education.coursework.map((course) => (
                <Badge key={course}>{course}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </MotionSection>
  );
}

function ContactSection() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(form.get("subject") || "Portfolio inquiry"));
    const body = encodeURIComponent(
      `Name: ${form.get("name")}\nEmail: ${form.get("email")}\n\n${form.get("message")}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <MotionSection id="contact">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something impactful together."
          description="Have a role, project, or idea in mind? Send a message and I will get back to you."
        />
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Card className="glass">
            <CardContent className="space-y-4 p-6 md:p-8">
              <Button asChild variant="outline" className="w-full justify-start">
                <a href={`mailto:${profile.email}`}>
                  <Mail className="h-4 w-4" />
                  {profile.email}
                </a>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </Button>
            </CardContent>
          </Card>
          <Card className="glass">
            <CardContent className="p-6 md:p-8">
              <form onSubmit={onSubmit} className="grid gap-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <Input name="name" placeholder="Your name" required aria-label="Your name" />
                  <Input name="email" type="email" placeholder="Your email" required aria-label="Your email" />
                </div>
                <Input name="subject" placeholder="Subject" required aria-label="Subject" />
                <Textarea name="message" placeholder="Message" required aria-label="Message" />
                <Button type="submit" className="w-full md:w-fit">
                  Send Message <Send className="h-4 w-4" />
                </Button>
                {sent ? <p className="text-sm text-primary">Opening your email client with the message ready.</p> : null}
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </MotionSection>
  );
}

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
      <footer className="border-t border-border/70 py-8">
        <div className="container flex flex-col gap-3 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© 2026 Abhishek G M. Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.</p>
          <a href="#home" className="text-primary transition hover:text-foreground">
            Back to top
          </a>
        </div>
      </footer>
    </main>
  );
}
