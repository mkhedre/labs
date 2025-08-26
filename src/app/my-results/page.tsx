"use client";

import { useEffect, useState } from 'react';
import { auth } from '@/lib/firebase';
import { getPatientRecordsByEmail } from '@/lib/data';
import type { Patient } from '@/lib/types';
import { onAuthStateChanged, User } from 'firebase/auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FileText, Download, Clock, ShieldCheck, User as UserIcon, Calendar, AlertCircle, File as FileIcon, Edit, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';

export default function MyResultsPage() {
    const [user, setUser] = useState<User | null>(null);
    const [patients, setPatients] = useState<Patient[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                try {
                    const records = await getPatientRecordsByEmail(currentUser.email!);
                    setPatients(records);
                } catch (err) {
                    setError('فشل في تحميل النتائج.');
                    console.error(err);
                }
            } else {
                // Handle logged out state, maybe redirect
                setUser(null);
                setPatients([]);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    if (loading) {
        return (
             <div className="flex min-h-screen flex-col">
                <Header />
                 <main className="flex-1 flex items-center justify-center">
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                 </main>
                <Footer />
            </div>
        );
    }
    
    if (!user) {
        return (
             <div className="flex min-h-screen flex-col">
                <Header />
                <main className="flex-1 flex items-center justify-center">
                    <Alert variant="destructive" className="max-w-lg">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>وصول غير مصرح به</AlertTitle>
                        <AlertDescription>
                            يجب عليك تسجيل الدخول لعرض هذه الصفحة.
                            <Button asChild variant="link" className="p-0 h-auto mr-1">
                                <Link href="/patient-login">الذهاب إلى صفحة تسجيل الدخول</Link>
                            </Button>
                        </AlertDescription>
                    </Alert>
                </main>
                <Footer />
            </div>
        )
    }

    return (
         <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1 py-12 bg-slate-50 dark:bg-slate-900/50">
                <div className="container">
                    <h1 className="text-3xl font-bold mb-8">نتائجي الطبية</h1>
                    {error && (
                         <Alert variant="destructive" className="max-w-lg mx-auto">
                            <AlertCircle className="h-4 w-4" />
                            <AlertTitle>حدث خطأ</AlertTitle>
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}

                    {patients.length === 0 && !error && (
                         <Card className="w-full max-w-3xl mx-auto">
                            <CardContent className="pt-6">
                                <p className="text-center text-muted-foreground">
                                    لم يتم العثور على نتائج مرتبطة بحسابك حتى الآن.
                                </p>
                            </CardContent>
                         </Card>
                    )}

                    <div className="space-y-8">
                        {patients.map(patient => (
                             <Card key={patient.id} className="w-full max-w-3xl mx-auto">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <ShieldCheck className="text-primary" />
                                        نتائج المختبر
                                    </CardTitle>
                                    <CardDescription>
                                       رمز الوصول للرجوع إليه: {patient.accessCode}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    {new Date() < new Date(patient.availabilityDate) ? (
                                        <Alert>
                                            <Clock className="h-4 w-4" />
                                            <AlertTitle>النتائج غير متوفرة بعد</AlertTitle>
                                            <AlertDescription>
                                                يتم معالجة نتائجك. ستكون متاحة بعد{' '}
                                                <span className="font-semibold">
                                                    {format(new Date(patient.availabilityDate), "PPP 'في' p", { locale: ar })}
                                                </span>.
                                            </AlertDescription>
                                        </Alert>
                                    ) : (
                                        <div className="space-y-6">
                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                                <div className="flex items-center gap-2">
                                                    <UserIcon className="h-4 w-4 text-muted-foreground" />
                                                    <strong>المريض:</strong> {patient.name}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="h-4 w-4 text-muted-foreground" />
                                                    <strong>آخر تحديث:</strong> {format(new Date(patient.uploadedAt), "PPP", { locale: ar })}
                                                </div>
                                            </div>

                                            {patient.notes && (
                                                <div>
                                                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                                                        <Edit className="text-primary" />
                                                        ملاحظات الطبيب
                                                    </h3>
                                                    <p className="p-4 border rounded-lg bg-background text-sm whitespace-pre-wrap font-sans">{patient.notes}</p>
                                                </div>
                                            )}

                                            <div className="space-y-4">
                                                <h3 className="font-semibold flex items-center gap-2">
                                                    <FileText className="text-primary" />
                                                    ملفات النتائج
                                                </h3>
                                                {(patient.files && patient.files.length > 0) ? (
                                                    <ul className="space-y-3">
                                                        {patient.files.map(file => (
                                                            <li key={file.id} className="flex items-center justify-between p-3 rounded-lg border bg-background">
                                                                <div className="flex items-center gap-3">
                                                                    <FileIcon className="h-6 w-6 text-muted-foreground" />
                                                                    <span className="font-medium">{file.name}</span>
                                                                </div>
                                                                <Button asChild size="sm">
                                                                    <a href={file.url} download target="_blank" rel="noopener noreferrer">
                                                                        <Download className="ml-2 h-4 w-4" />
                                                                        تنزيل
                                                                    </a>
                                                                </Button>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                ) : (
                                                    <p className="text-muted-foreground text-center py-4">لا توجد ملفات نتائج متاحة حاليًا.</p>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
