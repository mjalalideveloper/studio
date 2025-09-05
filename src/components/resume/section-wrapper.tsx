import React from 'react';

interface SectionWrapperProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
  setRef: (el: HTMLElement | null) => void;
}

export function SectionWrapper({
  id,
  title,
  children,
  className,
  setRef,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      ref={setRef}
      className={`container mx-auto min-h-[40vh] py-16 px-4 ${className}`}
    >
      <h2 className="mb-8 text-3xl font-bold text-primary text-glow">
        <span className="text-accent">#</span> {title}
      </h2>
      <div className="border-l-2 border-primary/30 pl-8">{children}</div>
    </section>
  );
}
