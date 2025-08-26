import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { AlertCircle } from 'lucide-react';
import Link from 'next/link';


export default function UnauthorizedPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1 flex items-center justify-center">
                <Alert variant="destructive" className="max-w-lg">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>وصول غير مصرح به</AlertTitle>
                    <AlertDescription>
                        ليس لديك الإذن لعرض هذه الصفحة.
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
