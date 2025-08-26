import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PatientCodeForm } from "@/components/PatientCodeForm";
import { Beaker, Stethoscope, Microscope, HeartPulse } from "lucide-react";
import Image from "next/image";

const services = [
  {
    icon: <Beaker className="h-8 w-8 text-primary" />,
    title: "Clinical Chemistry",
    description: "Comprehensive metabolic panels, lipid profiles, and more.",
  },
  {
    icon: <Microscope className="h-8 w-8 text-primary" />,
    title: "Hematology",
    description: "Complete blood counts (CBC), coagulation tests, and blood disorder analysis.",
  },
  {
    icon: <Stethoscope className="h-8 w-8 text-primary" />,
    title: "Microbiology",
    description: "Identification of bacteria, fungi, and parasites to diagnose infections.",
  },
  {
    icon: <HeartPulse className="h-8 w-8 text-primary" />,
    title: "Cardiology Diagnostics",
    description: "Advanced heart health screenings and cardiac marker analysis.",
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
              Fast, Accurate, and Secure Lab Results.
            </h1>
            <p className="text-lg text-muted-foreground">
              MediResults provides state-of-the-art laboratory services with a
              focus on patient convenience and data security. Access your results
              online with your unique code.
            </p>
          </div>
          <div className="flex justify-center">
            <PatientCodeForm />
          </div>
        </section>

        <section id="services" className="py-12 md:py-24 bg-card">
          <div className="container">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Our Services</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We offer a wide range of diagnostic tests to meet your healthcare needs.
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
                <h2 className="text-3xl md:text-4xl font-bold">Trusted by Professionals</h2>
                <p className="text-lg text-muted-foreground">
                    Our lab is equipped with the latest technology and staffed by experienced professionals dedicated to providing the highest quality of care.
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
