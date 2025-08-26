"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserPlus, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { signupAction } from '@/lib/actions';
import Link from 'next/link';

export default function SignupPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Call server action to set role and create profile
            const result = await signupAction({
                uid: user.uid,
                email: user.email!,
                name: name,
                role: 'patient'
            });

            if (!result.success) {
                throw new Error(result.message);
            }

            toast({
                title: "تم إنشاء الحساب بنجاح",
                description: "جاري تسجيل دخولك...",
            });

            // The onAuthStateChanged listener in a layout/provider would typically handle this redirect.
            // For now, we'll redirect manually.
            router.push('/my-results');

        } catch (error: any) {
            console.error("Signup failed:", error);
            let errorMessage = "فشل إنشاء الحساب. ";
            if (error.code === 'auth/email-already-in-use') {
                errorMessage += "هذا البريد الإلكتروني مستخدم بالفعل.";
            } else {
                errorMessage += "يرجى المحاولة مرة أخرى.";
            }
            toast({
                title: "خطأ في إنشاء الحساب",
                description: errorMessage,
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
                        <UserPlus className="text-primary" />
                        إنشاء حساب جديد
                    </CardTitle>
                    <CardDescription>أنشئ حسابًا لعرض نتائجك الطبية وإدارتها.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSignup} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">الاسم الكامل</Label>
                            <Input id="name" placeholder="على سبيل المثال، جون دو" required value={name} onChange={e => setName(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">البريد الإلكتروني</Label>
                            <Input id="email" type="email" placeholder="patient@example.com" required value={email} onChange={e => setEmail(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">كلمة المرور</Label>
                            <Input id="password" type="password" required minLength={6} placeholder="6 أحرف على الأقل" value={password} onChange={e => setPassword(e.target.value)} />
                        </div>
                        <Button type="submit" className="w-full" disabled={isLoading}>
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            إنشاء الحساب
                        </Button>
                         <div className="text-center text-sm">
                            لديك حساب بالفعل؟{" "}
                            <Link href="/patient-login" className="underline">
                                تسجيل الدخول
                            </Link>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
