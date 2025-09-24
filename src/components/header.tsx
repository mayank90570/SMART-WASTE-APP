"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Leaf, LogOut, Moon, Sun, LayoutDashboard, FileText, BarChart2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

// A simple theme toggle for demonstration purposes.
// In a real app, this would use React Context and persist the theme.
const toggleTheme = () => {
  document.documentElement.classList.toggle('dark');
};

const UserNav = () => {
    const pathname = usePathname();
    return (
        <nav className="flex items-center space-x-2 lg:space-x-4">
            <Link
                href="/dashboard/user"
                className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    pathname === "/dashboard/user" ? "text-primary" : "text-muted-foreground"
                )}
            >
                <LayoutDashboard className="h-4 w-4 mr-2 inline-block" />
                Dashboard
            </Link>
            <Link
                href="/dashboard/user/complaints"
                className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    pathname === "/dashboard/user/complaints" ? "text-primary" : "text-muted-foreground"
                )}
            >
                 <FileText className="h-4 w-4 mr-2 inline-block" />
                My Complaints
            </Link>
        </nav>
    )
}

const MunicipalityNav = () => {
    const pathname = usePathname();
    return (
        <nav className="flex items-center space-x-2 lg:space-x-4">
            <Link
                href="/dashboard/municipality"
                className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    pathname.startsWith("/dashboard/municipality") && !pathname.includes("complaints") ? "text-primary" : "text-muted-foreground"
                )}
            >
                <BarChart2 className="h-4 w-4 mr-2 inline-block" />
                Dashboard
            </Link>
            <Link
                href="/dashboard/municipality/complaints"
                className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    pathname === "/dashboard/municipality/complaints" ? "text-primary" : "text-muted-foreground"
                )}
            >
                 <FileText className="h-4 w-4 mr-2 inline-block" />
                Complaints
            </Link>
        </nav>
    )
}

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const avatar = PlaceHolderImages.find(img => img.id === 'current-user-avatar');
  
  const isUserDashboard = pathname.startsWith('/dashboard/user');
  const isMunicipalityDashboard = pathname.startsWith('/dashboard/municipality');

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href={isUserDashboard ? "/dashboard/user" : "/dashboard/municipality"} className="flex items-center gap-2 font-bold font-headline text-primary">
            <Leaf className="h-6 w-6" />
            <span className="text-lg">EcoTrack</span>
          </Link>
        </div>

        <div className="flex-1">
            {isUserDashboard && <UserNav />}
            {isMunicipalityDashboard && <MunicipalityNav />}
        </div>
        
        <div className="flex items-center justify-end space-x-2">
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Avatar className="h-8 w-8">
                  {avatar && <AvatarImage src={avatar.imageUrl} alt="User Avatar" />}
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{isMunicipalityDashboard ? 'Municipality Admin' : 'Alex Doe'}</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {isMunicipalityDashboard ? 'admin@ecotrack.com' : 'alex.doe@example.com'}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push('/')}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
