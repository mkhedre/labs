import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { FlaskConical, LayoutDashboard, User, LogOut } from 'lucide-react';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider>
            <Sidebar side="right">
                <SidebarHeader>
                    <Link href="/" className="flex items-center gap-2 font-bold text-lg">
                        <FlaskConical className="h-6 w-6 text-primary" />
                        <span>النتائج الطبية</span>
                    </Link>
                </SidebarHeader>
                <SidebarContent>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton asChild isActive>
                                <Link href="/dashboard">
                                    <LayoutDashboard />
                                    <span>لوحة التحكم</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarContent>
                <SidebarFooter>
                     <div className="flex items-center gap-3">
                        <Avatar>
                            <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="@drsmith" data-ai-hint="doctor" />
                            <AvatarFallback>DS</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                            <span className="font-semibold text-sm">د. سميث</span>
                            <span className="text-xs text-muted-foreground">طبيب قلب</span>
                        </div>
                        <Button variant="ghost" size="icon" className="mr-auto" asChild>
                            <Link href="/">
                                <LogOut />
                            </Link>
                        </Button>
                    </div>
                </SidebarFooter>
            </Sidebar>
            <SidebarInset>
                <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                    <div className="container flex h-14 items-center">
                        <div className="flex-1" />
                        <SidebarTrigger className="md:hidden" />
                        <h1 className="font-semibold text-xl mr-4 md:mr-0">لوحة تحكم الطبيب</h1>
                    </div>
                </header>
                <main className="p-4 md:p-8">
                    {children}
                </main>
            </SidebarInset>
        </SidebarProvider>
    );
}
