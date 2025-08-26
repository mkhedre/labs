import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PatientCodeForm } from "@/components/PatientCodeForm";
import { Beaker, Stethoscope, Microscope, HeartPulse, ShieldCheck, Zap, Award, Users, Home as HomeIcon, Sun, Sparkles, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: <Beaker className="h-8 w-8 text-primary" />,
    title: "الكيمياء السريرية",
    description: "لوحات التمثيل الغذائي الشاملة، وملفات الدهون، وأكثر من ذلك.",
  },
  {
    icon: <Microscope className="h-8 w-8 text-primary" />,
    title: "أمراض الدم",
    description: "تعداد الدم الكامل (CBC)، واختبارات التخثر، وتحليل اضطرابات الدم.",
  },
  {
    icon: <Stethoscope className="h-8 w-8 text-primary" />,
    title: "علم الأحياء الدقيقة",
    description: "تحديد البكتيريا والفطريات والطفيليات لتشخيص العدوى.",
  },
  {
    icon: <HeartPulse className="h-8 w-8 text-primary" />,
    title: "تشخيص أمراض القلب",
    description: "فحوصات متقدمة لصحة القلب وتحليل علامات القلب.",
  },
];

const whyChooseUsFeatures = [
    {
        icon: <Award className="h-10 w-10 text-primary" />,
        title: "دقة معتمدة",
        description: "نتائج موثوقة وعالية الدقة من مختبراتنا المعتمدة بالكامل."
    },
    {
        icon: <Users className="h-10 w-10 text-primary" />,
        title: "فريق من الخبراء",
        description: "أخصائيون متخصصون في علم الأمراض وخبراء مختبرات متاحون لخدمتك."
    },
    {
        icon: <Zap className="h-10 w-10 text-primary" />,
        title: "خدمة سريعة",
        description: "الحصول على النتائج بسرعة، مع توفر معظم الاختبارات في غضون 24 ساعة."
    },
    {
        icon: <HomeIcon className="h-10 w-10 text-primary" />,
        title: "الزيارات المنزلية",
        description: "نقدم خدمة سحب العينات بشكل مريح في منزلك أو مكتبك."
    }
];

const healthPackages = [
    {
        icon: <Sun className="h-8 w-8 text-white" />,
        title: "باقة الفحص الشامل",
        price: "499 ر.س",
        features: ["صورة دم كاملة", "وظائف الكلى والكبد", "ملف الدهون", "فحص السكري"],
        featured: true,
    },
    {
        icon: <Sparkles className="h-8 w-8 text-white" />,
        title: "باقة الفيتامينات والمعادن",
        price: "349 ر.س",
        features: ["فيتامين د", "فيتامين ب12", "حديد ومخزون الحديد", "كالسيوم"],
        featured: false,
    },
    {
        icon: <HeartPulse className="h-8 w-8 text-white" />,
        title: "باقة صحة القلب",
        price: "599 ر.س",
        features: ["ملف الدهون الكامل", "CRP-hs", "Homocysteine", "Lp(a)"],
        featured: false,
    }
]

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="relative w-full py-24 md:py-32 lg:py-40">
           <div
            className="absolute inset-0 -z-20 h-full w-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('https://picsum.photos/1600/900')", backgroundAttachment: 'fixed' }}
            data-ai-hint="modern laboratory"
          ></div>
          <div className="absolute inset-0 -z-10 h-full w-full bg-background/70 backdrop-blur-sm"></div>
          <div className="container px-4 md:px-6 text-center space-y-6 relative z-0">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              نتائج مخبرية سريعة ودقيقة وآمنة.
            </h1>
            <p className="mx-auto max-w-[700px] text-lg text-foreground/80 md:text-xl">
              تقدم النتائج الطبية خدمات مخبرية حديثة مع التركيز على راحة المريض وأمن البيانات. يمكنك الوصول إلى نتائجك عبر الإنترنت باستخدام رمزك الفريد.
            </p>
          </div>
          <div className="container px-4 md:px-6 mt-12 flex justify-center relative z-0">
            <PatientCodeForm />
          </div>
        </section>

        <section id="why-us" className="py-12 md:py-24">
            <div className="container">
                 <div className="text-center space-y-4 mb-12">
                    <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">لماذا تختارنا؟</div>
                    <h2 className="text-3xl md:text-4xl font-bold">شريكك الصحي الموثوق</h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        نحن ملتزمون بتقديم خدمات استثنائية ورعاية شخصية.
                    </p>
                </div>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {whyChooseUsFeatures.map((feature) => (
                        <div key={feature.title} className="flex flex-col items-center text-center p-6 rounded-lg bg-card shadow-sm hover:shadow-lg transition-shadow border border-transparent hover:border-primary/20">
                            <div className="mb-4 p-4 rounded-full bg-primary/10">{feature.icon}</div>
                            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                            <p className="text-muted-foreground">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>


        <section id="services" className="py-12 md:py-24 bg-card/80">
          <div className="container">
            <div className="text-center space-y-4 mb-12">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">خدماتنا</div>
              <h2 className="text-3xl md:text-4xl font-bold">مجموعة شاملة من الاختبارات التشخيصية</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                نحن نقدم مجموعة واسعة من الاختبارات التشخيصية لتلبية احتياجات الرعاية الصحية الخاصة بك.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => (
                <div key={service.title} className="flex flex-col items-center text-center p-6 rounded-lg bg-background shadow-sm hover:shadow-lg transition-shadow">
                  <div className="mb-4 p-3 rounded-full bg-primary/10">{service.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="packages" className="py-12 md:py-24">
            <div className="container">
                <div className="text-center space-y-4 mb-12">
                    <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">باقات الصحة</div>
                    <h2 className="text-3xl md:text-4xl font-bold">باقات مختارة بعناية من أجل صحتك</h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        اختر من باقاتنا الصحية الشاملة للبقاء على اطلاع بصحتك.
                    </p>
                </div>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {healthPackages.map((pkg) => (
                       <Card key={pkg.title} className={`flex flex-col ${pkg.featured ? 'border-2 border-primary shadow-lg' : ''}`}>
                           <CardHeader className={`p-6 ${pkg.featured ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                               <div className="flex items-center gap-4">
                                   <div className={`p-3 rounded-full ${pkg.featured ? 'bg-white/20' : 'bg-primary text-primary-foreground'}`}>{pkg.icon}</div>
                                   <CardTitle className="text-xl">{pkg.title}</CardTitle>
                               </div>
                           </CardHeader>
                           <CardContent className="p-6 flex-1 flex flex-col">
                               <p className="text-3xl font-bold mb-4">{pkg.price}</p>
                               <ul className="space-y-3 text-muted-foreground flex-1">
                                   {pkg.features.map(feature => (
                                       <li key={feature} className="flex items-center gap-2">
                                           <ShieldCheck className="h-5 w-5 text-green-500" />
                                           <span>{feature}</span>
                                       </li>
                                   ))}
                               </ul>
                               <Button className={`w-full mt-6 ${!pkg.featured ? 'bg-primary/80' : ''}`}>
                                   اطلب الآن
                               </Button>
                           </CardContent>
                       </Card>
                    ))}
                </div>
            </div>
        </section>

        <section id="house-visit" className="py-12 md:py-24 bg-primary/5">
            <div className="container">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6 text-center md:text-right">
                        <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">الراحة في منزلك</div>
                        <h2 className="text-3xl md:text-4xl font-bold">اطلب زيارة منزلية</h2>
                        <p className="text-lg text-muted-foreground">
                            لا تستطيع الحضور إلى المختبر؟ لا مشكلة. فريقنا المتخصص سيأتي إليك لسحب العينات بكل راحة وسرية في منزلك أو مكتبك.
                        </p>
                        <Button size="lg">
                            <HomeIcon className="ml-2" />
                            احجز زيارة منزلية الآن
                        </Button>
                    </div>
                     <div className="relative aspect-video">
                        <Image
                            src="https://picsum.photos/600/400"
                            alt="House visit service"
                            fill
                            className="rounded-lg shadow-lg object-cover"
                            data-ai-hint="nurse patient home"
                        />
                    </div>
                </div>
            </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}