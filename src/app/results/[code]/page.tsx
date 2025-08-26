import { getPatientByCode } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FileText, Download, Clock, ShieldCheck, User, Calendar, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';

export default async function ResultPage({ params }: { params: { code: string } }) {
  const patient = await getPatientByCode(params.code);
  const now = new Date();

  if (!patient) {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1 flex items-center justify-center">
                <Alert variant="destructive" className="max-w-lg">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>رمز غير صالح</AlertTitle>
                    <AlertDescription>
                        رمز الوصول الذي أدخلته غير صالح. يرجى التحقق من الرمز والمحاولة مرة أخرى.
                        <Button asChild variant="link" className="p-0 h-auto mr-1">
                            <Link href="/">العودة إلى الصفحة الرئيسية</Link>
                        </Button>
                    </AlertDescription>
                </Alert>
            </main>
            <Footer />
        </div>
    );
  }

  const isAvailable = now >= patient.availabilityDate;

  return (
    <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-12">
            <Card className="w-full max-w-3xl">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <ShieldCheck className="text-primary" />
                        نتائج المختبر الخاصة بك
                    </CardTitle>
                    <CardDescription>
                        عرض النتائج بشكل آمن لرمز الوصول: {patient.accessCode}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {!isAvailable ? (
                        <Alert>
                            <Clock className="h-4 w-4" />
                            <AlertTitle>النتائج غير متوفرة بعد</AlertTitle>
                            <AlertDescription>
                                يتم معالجة نتائجك. ستكون متاحة بعد{' '}
                                <span className="font-semibold">
                                    {format(patient.availabilityDate, "PPP 'في' p", { locale: ar })}
                                </span>.
                            </AlertDescription>
                        </Alert>
                    ) : (
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                <div className="flex items-center gap-2">
                                    <User className="h-4 w-4 text-muted-foreground" />
                                    <strong>المريض:</strong> {patient.name}
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-muted-foreground" />
                                    <strong>تاريخ المعالجة:</strong> {format(patient.uploadedAt, "PPP", { locale: ar })}
                                </div>
                            </div>
                            <div className="p-4 border rounded-lg bg-background">
                                <h3 className="font-semibold mb-4 flex items-center gap-2">
                                    <FileText className="text-primary" />
                                    تفاصيل النتيجة
                                </h3>
                                {patient.resultType === 'pdf' && (
                                    <div className="text-center space-y-4">
                                        <p>نتائجك متاحة كملف PDF.</p>
                                        <Button asChild>
                                            <a href={patient.resultUrl} download>
                                                <Download className="ml-2 h-4 w-4" />
                                                تنزيل PDF
                                            </a>
                                        </Button>
                                    </div>
                                )}
                                {patient.resultType === 'image' && (
                                    <div className="space-y-4">
                                        <Image src={patient.resultUrl} alt="Lab result" width={800} height={1100} className="rounded-md border" data-ai-hint="lab report" />
                                        <Button asChild>
                                            <a href={patient.resultUrl} download>
                                                <Download className="ml-2 h-4 w-4" />
                                                تنزيل الصورة
                                            </a>
                                        </Button>
                                    </div>
                                )}
                                {patient.resultType === 'text' && (
                                    <pre className="p-4 bg-muted rounded-md text-sm whitespace-pre-wrap font-sans">
                                        {patient.resultText}
                                    </pre>
                                )}
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
        </main>
        <Footer />
    </div>
  );
}
