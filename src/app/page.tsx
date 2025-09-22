import { LoginForm } from '@/components/login-form';
import { Leaf } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="flex flex-col items-center gap-4 mb-8 text-center">
        <div className="bg-primary rounded-full p-3">
          <Leaf className="h-10 w-10 text-primary-foreground" />
        </div>
        <h1 className="text-4xl font-bold font-headline text-primary">
          EcoTrack
        </h1>
        <p className="max-w-md text-muted-foreground">
          An intelligent solution for modern waste management. Please log in to continue.
        </p>
      </div>
      <LoginForm />
    </main>
  );
}
