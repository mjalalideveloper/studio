import { BlinkingCursor } from '@/components/blinking-cursor';

type ResumeHeaderProps = {
  currentSection: string;
};

export function ResumeHeader({ currentSection }: ResumeHeaderProps) {
  return (
    <header className="sticky top-0 z-20 bg-background/80 p-4 backdrop-blur-sm">
      <div className="container mx-auto">
        <div className="font-mono text-lg">
          <span className="text-accent">user@codeterminal</span>
          <span className="text-primary">:</span>
          <span className="text-muted-foreground">~</span>
          <span className="text-primary">$</span> cd /{currentSection}
          <BlinkingCursor />
        </div>
      </div>
    </header>
  );
}
