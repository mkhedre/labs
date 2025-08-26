"use client";

import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Stethoscope } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
    const router = useRouter();
    const { toast } = useToast();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, you'd handle authentication here.
        toast({
            title: "تم تسجيل الدخول بنجاح",
            description: "جاري إعادة توجيهك إلى لوحة التحكم الخاصة بك...",
        });
        router.push('/dashboard');
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-background p-4">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-2xl">
                        <Stethoscope className="text-primary" />
                        بوابة الطبيب
                    </CardTitle>
                    <CardDescription>أدخل بيانات الاعتماد الخاصة بك للوصول إلى لوحة التحكم الخاصة بك.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">البريد الإلكتروني</Label>
                            <Input id="email" type="email" placeholder="doctor@example.com" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">كلمة المرور</Label>
                            <Input id="password" type="password" required />
                        </div>
                        <Button type="submit" className="w-full">تسجيل الدخول</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
