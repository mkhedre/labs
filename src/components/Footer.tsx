import { FlaskConical, Twitter, Facebook, Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-muted text-muted-foreground border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
             <Link href="/" className="flex items-center gap-2 font-bold text-lg text-foreground">
                <FlaskConical className="h-6 w-6 text-primary" />
                <span>النتائج الطبية</span>
            </Link>
            <p className="text-sm">شريكك الموثوق لنتائج المختبرات الطبية الدقيقة والسريعة.</p>
             <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-foreground"><Twitter size={20} /></Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground"><Facebook size={20} /></Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground"><Instagram size={20} /></Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground"><Linkedin size={20} /></Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-foreground">روابط سريعة</h4>
            <ul className="space-y-2">
              <li><Link href="/#services" className="hover:text-foreground">خدماتنا</Link></li>
              <li><Link href="/#packages" className="hover:text-foreground">باقات الصحة</Link></li>
              <li><Link href="/#why-us" className="hover:text-foreground">لماذا تختارنا</Link></li>
              <li><Link href="/login" className="hover:text-foreground">بوابة الطبيب</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-foreground">تواصل معنا</h4>
            <ul className="space-y-2 text-sm">
                <li><p>الرياض، المملكة العربية السعودية</p></li>
                <li><p>contact@mediresults.com</p></li>
                <li><p>9200 12345</p></li>
            </ul>
          </div>
           <div>
            <h4 className="font-semibold mb-4 text-foreground">قانوني</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="hover:text-foreground">سياسة الخصوصية</Link></li>
              <li><Link href="#" className="hover:text-foreground">شروط الخدمة</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t mt-8 pt-6 text-center text-sm">
          <p>&copy; {currentYear} النتائج الطبية. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
