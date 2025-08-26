"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Stethoscope, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import Link from 'next/link';

export default function DoctorLoginPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const idTokenResult = await userCredential.user.getIdTokenResult();

            // Note: In a real app, you might have an admin process to set doctor roles.
            // Here we assume any login attempt on this page is for a doctor.
            // The role should ideally be pre-assigned in the backend.
            if (idTokenResult.claims.role !== 'doctor') {
                 toast({
                    title: "وصول غير مصرح به",
                    description: "هذه البوابة مخصصة للأطباء فقط.",
                    variant: "destructive",
                });
                await auth.signOut();
                setIsLoading(false);
                return;
            }

            toast({
                title: "تم تسجيل الدخول بنجاح",
                description: "جاري إعادة توجيهك إلى لوحة التحكم الخاصة بك...",
            });
            router.push('/dashboard');
        } catch (error: any) {
            console.error("Login failed:", error);
            toast({
                title: "فشل تسجيل الدخول",
                description: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
                variant: "destructive",
            });
            setIsLoading(false);
        }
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
                            <Input id="email" type="email" placeholder="doctor@example.com" required value={email} onChange={e => setEmail(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">كلمة المرور</Label>
                            <Input id="password" type="password" required value={password} onChange={e => setPassword(e.target.value)} />
                        </div>
                        <Button type="submit" className="w-full" disabled={isLoading}>
                             {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            تسجيل الدخول
                        </Button>
                        <div className="text-center text-sm">
                            لست طبيباً؟{" "}
                            <Link href="/patient-login" className="underline">
                                تسجيل دخول المريض
                            </Link>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
