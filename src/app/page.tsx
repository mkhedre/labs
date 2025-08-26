import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PatientCodeForm } from "@/components/PatientCodeForm";
import { Beaker, Stethoscope, Microscope, HeartPulse } from "lucide-react";
import Image from "next/image";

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
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="container grid lg:grid-cols-2 gap-12 items-center py-12 md:py-24">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">
              نتائج مخبرية سريعة ودقيقة وآمنة.
            </h1>
            <p className="text-lg text-muted-foreground">
              تقدم MediResults خدمات مخبرية حديثة مع التركيز على راحة المريض وأمن البيانات. يمكنك الوصول إلى نتائجك عبر الإنترنت باستخدام رمزك الفريد.
            </p>
          </div>
          <div className="flex justify-center">
            <PatientCodeForm />
          </div>
        </section>

        <section id="services" className="py-12 md:py-24 bg-card">
          <div className="container">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">خدماتنا</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                نحن نقدم مجموعة واسعة من الاختبارات التشخيصية لتلبية احتياجات الرعاية الصحية الخاصة بك.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => (
                <div key={service.title} className="flex flex-col items-center text-center p-4">
                  <div className="mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container flex flex-col md:flex-row items-center gap-8 py-12 md:py-24">
            <div className="flex-1 space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold">موثوق به من قبل المحترفين</h2>
                <p className="text-lg text-muted-foreground">
                    مختبرنا مجهز بأحدث التقنيات ويعمل به محترفون ذوو خبرة ملتزمون بتقديم أعلى مستويات الجودة في الرعاية.
                </p>
            </div>
            <div className="flex-1">
                <Image
                    src="https://picsum.photos/600/400"
                    alt="Lab professionals"
                    width={600}
                    height={400}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="medical laboratory"
                />
            </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
