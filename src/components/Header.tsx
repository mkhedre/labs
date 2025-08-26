"use client";
import Link from 'next/link';
import { FlaskConical, LogIn, LogOut, User, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';


export function Header() {
  const [user, setUser] = useState(auth.currentUser);
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/');
  };
  
  const getAvatarFallback = (email: string) => {
    return email ? email.substring(0, 2).toUpperCase() : 'U';
  }


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <FlaskConical className="h-6 w-6 text-primary" />
          <span className="text-lg">النتائج الطبية</span>
        </Link>
        <nav className="mr-auto flex items-center gap-4">
          {isClient && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                     <Avatar className="h-9 w-9">
                        {/* Add user avatar image if available in their profile */}
                        <AvatarImage src="" alt={user.email || ''} />
                        <AvatarFallback>{getAvatarFallback(user.email || '')}</AvatarFallback>
                     </Avatar>
                  </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">مرحباً</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => router.push('/my-results')}>
                  <User className="ml-2 h-4 w-4" />
                  <span>نتائجي</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="ml-2 h-4 w-4" />
                  <span>تسجيل الخروج</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

          ) : (
            <div className="flex items-center gap-2">
                <Button asChild variant="ghost">
                    <Link href="/patient-login">
                        <LogIn className="ml-2 h-4 w-4" />
                        تسجيل دخول
                    </Link>
                </Button>
                 <Button asChild>
                    <Link href="/signup">
                        <UserPlus className="ml-2 h-4 w-4" />
                        حساب جديد
                    </Link>
                </Button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
