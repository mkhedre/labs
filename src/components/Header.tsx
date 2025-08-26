import Link from 'next/link';
import { FlaskConical, Stethoscope } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <FlaskConical className="h-6 w-6 text-primary" />
          <span className="text-lg">MediResults</span>
        </Link>
        <nav className="ml-auto flex items-center gap-4">
          <Button asChild>
            <Link href="/login">
              <Stethoscope className="mr-2 h-4 w-4" />
              Doctor Portal
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
