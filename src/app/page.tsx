import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen bg-background p-4 text-center overflow-hidden">
      <div className="relative mb-8 p-4 bg-primary/10 rounded-lg pixel-border z-10">
        <h1 className="text-5xl md:text-7xl font-bold text-primary font-pixel text-shadow">
          Canteen Dash
        </h1>
        <p className="text-xl md:text-2xl mt-4 text-foreground/80 font-medium">
          Press Start to Order
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-md z-10">
        <Button asChild size="lg" className="h-16 text-lg pixel-border hover:bg-accent hover:text-accent-foreground transition-transform transform hover:-translate-y-1">
          <Link href="/student">
            Student Portal <ArrowRight className="ml-2 h-6 w-6" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="secondary" className="h-16 text-lg pixel-border hover:bg-primary hover:text-primary-foreground transition-transform transform hover:-translate-y-1">
          <Link href="/staff">
            Staff Dashboard <ArrowRight className="ml-2 h-6 w-6" />
          </Link>
        </Button>
      </div>
      <div className="mt-12 text-muted-foreground text-sm z-10">
        <p>© {new Date().getFullYear()} Canteen Dash. All rights reserved.</p>
        <p className="mt-1">A Super Cool Project</p>
      </div>
    </main>
  );
}
