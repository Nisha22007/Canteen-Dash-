import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, CupSoda, Pizza, Utensils } from 'lucide-react';
import AnimatedButton from '@/components/animated-button';
import { MushroomIcon, StarIcon } from '@/components/pixel-icons';

export default function Home() {
  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen p-4 text-center overflow-hidden retro-grid-background">
      {/* Decorative Icons */}
      <Utensils className="absolute top-1/4 left-1/4 h-32 w-32 text-primary/10 -translate-x-1/2 -translate-y-1/2" />
      <CupSoda className="absolute bottom-1/4 right-1/4 h-40 w-40 text-secondary/10 translate-x-1/2 translate-y-1/2" />
      <Pizza className="absolute top-10 right-20 h-24 w-24 text-accent/10 rotate-12" />

      <div className="relative z-10 w-full max-w-2xl">
        <div className="relative p-8 md:p-12 bg-card/80 rounded-lg pixel-border">
          <StarIcon className="absolute -top-10 -left-10 h-16 w-16 animate-sparkle" />
          <MushroomIcon className="absolute -top-5 -left-5 h-12 w-12" />

          <StarIcon className="absolute -top-10 -right-10 h-16 w-16 animate-sparkle" style={{ animationDelay: '0.2s' }} />
          <MushroomIcon className="absolute -top-5 -right-5 h-12 w-12 -scale-x-100" />
          
          <StarIcon className="absolute -bottom-10 -left-10 h-16 w-16 animate-sparkle" style={{ animationDelay: '0.4s' }} />
          <MushroomIcon className="absolute -bottom-5 -left-5 h-12 w-12" />

          <StarIcon className="absolute -bottom-10 -right-10 h-16 w-16 animate-sparkle" style={{ animationDelay: '0.6s' }}/>
          <MushroomIcon className="absolute -bottom-5 -right-5 h-12 w-12 -scale-x-100" />

          <div className="relative mb-8 p-4 bg-primary/10 rounded-lg pixel-border">
            <h1 className="text-5xl md:text-7xl font-bold text-primary font-pixel text-shadow">
              Canteen Dash
            </h1>
            <p className="text-xl md:text-2xl mt-4 text-foreground/80 font-pixel">
              Press Start to Order
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-md mx-auto mt-8">
            <AnimatedButton>
              <Button asChild size="lg" className="h-16 text-lg pixel-border hover:bg-accent hover:text-accent-foreground transition-transform transform hover:-translate-y-1 w-full">
                <Link href="/student">
                  Student Portal <ArrowRight className="ml-2 h-6 w-6" />
                </Link>
              </Button>
            </AnimatedButton>
            <AnimatedButton>
              <Button asChild size="lg" variant="secondary" className="h-16 text-lg pixel-border hover:bg-primary hover:text-primary-foreground transition-transform transform hover:-translate-y-1 w-full">
                <Link href="/staff">
                  Staff Dashboard <ArrowRight className="ml-2 h-6 w-6" />
                </Link>
              </Button>
            </AnimatedButton>
          </div>
        </div>
      </div>
      <div className="mt-12 text-muted-foreground text-sm z-10">
        <p>© {new Date().getFullYear()} Canteen Dash. All rights reserved.</p>
        <p className="mt-1">A Super Cool Project</p>
      </div>
    </main>
  );
}
