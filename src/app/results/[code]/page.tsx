import { getPatientByCode } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FileText, Download, Clock, ShieldCheck, User, Calendar, AlertCircle, File as FileIcon, Edit } from 'lucide-react';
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
        <main className="flex-1 flex items-center justify-center py-12 bg-slate-50 dark:bg-slate-900/50">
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
                                    <strong>آخر تحديث:</strong> {format(patient.uploadedAt, "PPP", { locale: ar })}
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
                                {patient.resultType === 'text' && (
                                     <pre className="p-4 bg-muted rounded-md text-sm whitespace-pre-wrap font-sans">
                                        {patient.resultText}
                                    </pre>
                                )}
                                {(patient.resultType === 'files' && patient.files && patient.files.length > 0) ? (
                                    <ul className="space-y-3">
                                        {patient.files.map(file => (
                                            <li key={file.id} className="flex items-center justify-between p-3 rounded-lg border bg-background">
                                                <div className="flex items-center gap-3">
                                                    <FileIcon className="h-6 w-6 text-muted-foreground" />
                                                    <span className="font-medium">{file.name}</span>
                                                </div>
                                                <Button asChild size="sm">
                                                    <a href={file.url} download>
                                                        <Download className="ml-2 h-4 w-4" />
                                                        تنزيل
                                                    </a>
                                                </Button>
                                            </li>
                                        ))}
                                    </ul>
                                ) : ( (patient.resultType === 'pdf' || patient.resultType === 'image') && (
                                    <div className="text-center space-y-4 p-4 border rounded-lg">
                                        <p>نتائجك جاهزة للتنزيل.</p>
                                        <Button asChild>
                                            <a href={patient.resultUrl} download>
                                                <Download className="ml-2 h-4 w-4" />
                                                تنزيل {patient.resultType === 'pdf' ? 'PDF' : 'الصورة'}
                                            </a>
                                        </Button>
                                    </div>
                                ))}

                                {(!patient.files || patient.files.length === 0) && patient.resultType !== 'text' && patient.resultType !== 'pdf' && patient.resultType !== 'image' && (
                                    <p className="text-muted-foreground text-center py-4">لا توجد ملفات نتائج متاحة حاليًا.</p>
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

    