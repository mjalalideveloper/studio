import { cn } from '@/lib/utils';

export function BlinkingCursor({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'ml-1 inline-block h-[1em] w-[0.5em] translate-y-1 bg-primary text-glow animate-blink',
        className
      )}
    />
  );
}
