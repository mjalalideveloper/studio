import { headers } from 'next/headers';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function ResumeFooter() {
  const headersList = headers();
  const ip = headersList.get('x-forwarded-for') ?? '127.0.0.1';

  const devIps = ['127.0.0.1', '::1', 'localhost'];
  // Simplified check for development environment. A more robust solution might use environment variables.
  const showAdminLink = devIps.some((devIp) => ip.includes(devIp));

  return (
    <footer className="border-t-2 border-dashed border-border/30 bg-background py-6 text-center text-sm text-muted-foreground">
      <div className="container mx-auto">
        {showAdminLink && (
          <div className="mb-4">
            <p className="text-primary">[System Message]: Admin access enabled for your IP.</p>
            <Button asChild variant="ghost" className="mt-2 text-accent hover:bg-accent/10 hover:text-accent">
              <Link href="/admin">cd /admin_panel</Link>
            </Button>
          </div>
        )}
        <p>
          Process finished with exit code 0.
        </p>
      </div>
    </footer>
  );
}
