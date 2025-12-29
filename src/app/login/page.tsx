'use client';

import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { Chrome } from 'lucide-react';
import LoadingBlock from '@/components/loading-block';

export default function LoginPage() {
  const { signInWithGoogle, loading } = useAuth();

  return (
    <div className="flex items-center justify-center min-h-screen bg-background mario-block-background">
      <div className="w-full max-w-sm mx-auto text-center p-8 bg-card rounded-lg shadow-lg pixel-border">
        <h1 className="text-4xl font-bold text-primary font-headline mb-4 text-shadow-sm">
          Canteen Dash
        </h1>
        <p className="text-muted-foreground mb-8">
          Please sign in to continue.
        </p>

        {loading ? (
          <div className="py-10">
            <LoadingBlock />
          </div>
        ) : (
          <Button
            onClick={signInWithGoogle}
            size="lg"
            className="w-full h-14 text-lg pixel-border hover:bg-accent hover:text-accent-foreground"
          >
            <Chrome className="mr-3 h-6 w-6" />
            Sign in with Google
          </Button>
        )}
      </div>
    </div>
  );
}
