import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PatientCodeForm } from "@/components/PatientCodeForm";
import { Beaker, Stethoscope, Microscope, HeartPulse, ShieldCheck, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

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

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="relative w-full py-24 md:py-32 lg:py-40">
          <div className="container px-4 md:px-6 text-center space-y-6">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-400 to-primary">
              نتائج مخبرية سريعة ودقيقة وآمنة.
            </h1>
            <p className="mx-auto max-w-[700px] text-lg text-muted-foreground md:text-xl">
              تقدم MediResults خدمات مخبرية حديثة مع التركيز على راحة المريض وأمن البيانات. يمكنك الوصول إلى نتائجك عبر الإنترنت باستخدام رمزك الفريد.
            </p>
          </div>
          <div className="container px-4 md:px-6 mt-12 flex justify-center">
            <PatientCodeForm />
          </div>
          <div
            className="absolute inset-0 -z-10 h-full w-full bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:[mask-image:radial-gradient(ellipse_at_center,transparent_20%,white)]"
            style={{ background: 'var(--background)'}}
            ></div>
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

        <section className="container py-12 md:py-24">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">موثوق ومؤمن</div>
                    <h2 className="text-3xl md:text-4xl font-bold">موثوق به من قبل المحترفين، ومصمم للمرضى</h2>
                    <p className="text-lg text-muted-foreground">
                        مختبرنا مجهز بأحدث التقنيات ويعمل به محترفون ذوو خبرة ملتزمون بتقديم أعلى مستويات الجودة في الرعاية. خصوصيتك هي أولويتنا القصوى.
                    </p>
                    <ul className="space-y-4 text-lg">
                        <li className="flex items-start gap-3">
                            <ShieldCheck className="h-6 w-6 text-primary mt-1 shrink-0" />
                            <span>وصول آمن للمرضى مع رموز فريدة.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <Zap className="h-6 w-6 text-primary mt-1 shrink-0" />
                            <span>تسليم النتائج بسرعة مباشرة إلى بوابتك الآمنة.</span>
                        </li>
                    </ul>
                </div>
                <div className="relative aspect-square">
                    <Image
                        src="https://picsum.photos/600/600"
                        alt="Lab professionals"
                        fill
                        className="rounded-lg shadow-lg object-cover"
                        data-ai-hint="medical laboratory"
                    />
                </div>
            </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}

    