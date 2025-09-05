'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  about,
  skills,
  experience,
  projects,
  contact,
} from '@/lib/resume-data';
import { ResumeHeader } from '@/components/resume/header';
import { SectionWrapper } from '@/components/resume/section-wrapper';
import { BlinkingCursor } from '@/components/blinking-cursor';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const sectionIds = ['home', 'about', 'skills', 'experience', 'projects', 'contact'];

export default function HomeClient() {
  const [currentSection, setCurrentSection] = useState('home');
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    sectionRefs.current = sectionRefs.current.slice(0, sectionIds.length);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setCurrentSection(entry.target.id);
            break;
          }
        }
      },
      {
        rootMargin: '-50% 0px -50% 0px', // Center of viewport
        threshold: 0,
      }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      sectionRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  const setSectionRef = (el: HTMLElement | null, index: number) => {
    sectionRefs.current[index] = el;
  };

  return (
    <>
      <ResumeHeader currentSection={currentSection} />
      <div className="flex-grow">
        <section
          id="home"
          ref={(el) => setSectionRef(el, 0)}
          className="container mx-auto flex min-h-[calc(100vh-80px)] items-center px-4"
        >
          <div>
            <p className="text-xl text-accent">Executing: introduction.sh</p>
            <h1 className="mt-4 text-5xl font-bold text-primary text-glow md:text-7xl">
              John Doe
            </h1>
            <p className="mt-4 text-2xl text-accent">
              &gt; Senior Software Engineer
              <BlinkingCursor />
            </p>
          </div>
        </section>

        <SectionWrapper
          id="about"
          title="about.txt"
          setRef={(el) => setSectionRef(el, 1)}
        >
          <p className="max-w-prose leading-relaxed text-muted-foreground">
            {about}
          </p>
        </SectionWrapper>

        <SectionWrapper
          id="skills"
          title="skills.json"
          setRef={(el) => setSectionRef(el, 2)}
        >
          <div className="flex max-w-prose flex-wrap gap-2">
            {skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="text-lg">
                {skill}
              </Badge>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper
          id="experience"
          title="experience.log"
          setRef={(el) => setSectionRef(el, 3)}
        >
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <div key={exp.id}>
                <h3 className="text-xl font-bold text-accent">{exp.role}</h3>
                <p className="text-md text-primary">
                  {exp.company} / {exp.period}
                </p>
                <p className="mt-2 text-muted-foreground">{exp.description}</p>
                {index < experience.length - 1 && <Separator className="mt-8 bg-border/50" />}
              </div>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper
          id="projects"
          title="projects/"
          setRef={(el) => setSectionRef(el, 4)}
        >
          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((project) => (
              <div
                key={project.id}
                className="rounded-sm border-2 border-border p-4 transition-colors hover:border-primary"
              >
                <Link href={project.link} target="_blank" rel="noopener noreferrer">
                  <h3 className="text-xl font-bold text-accent hover:underline">
                    {project.name}
                  </h3>
                </Link>
                <p className="mt-2 text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Badge key={tech} variant="outline" className="text-sm">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper
          id="contact"
          title="contact.sh"
          setRef={(el) => setSectionRef(el, 5)}
        >
          <div className="space-y-4 text-lg">
            <p>
              <span className="text-primary">Email:</span>{' '}
              <a href={`mailto:${contact.email}`} className="text-accent hover:underline">
                {contact.email}
              </a>
            </p>
            <p>
              <span className="text-primary">GitHub:</span>{' '}
              <a
                href={`https://github.com/${contact.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                {contact.github}
              </a>
            </p>
            <p>
              <span className="text-primary">LinkedIn:</span>{' '}
              <a
                href={`https://linkedin.com/in/${contact.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                {contact.linkedin}
              </a>
            </p>
          </div>
        </SectionWrapper>
      </div>
    </>
  );
}
