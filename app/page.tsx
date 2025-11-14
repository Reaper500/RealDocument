import Link from "next/link";
import { FileText, CreditCard, Package } from "lucide-react";
import TrustBar from "@/components/TrustBar";
import StepCard from "@/components/StepCard";

export default function HomePage() {
  const steps = [
    {
      icon: FileText,
      step: 1,
      title: "Fill Secure Form",
      description: "Complete our encrypted application form with your details",
    },
    {
      icon: CreditCard,
      step: 2,
      title: "Pay via Crypto/Bank",
      description: "Secure payment through cryptocurrency or bank transfer",
    },
    {
      icon: Package,
      step: 3,
      title: "Receive via DHL Express",
      description: "Your license delivered to your door in 5-7 business days",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-white to-accent/10 py-20 overflow-hidden">
        {/* Subtle EU Flag Wave Background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 right-10 w-64 h-64 bg-primary rounded-full blur-3xl eu-flag-wave"></div>
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-accent rounded-full blur-3xl eu-flag-wave" style={{ animationDelay: "1s" }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Get Your Legal EU Driver's License
            </h1>
            <p className="text-2xl md:text-3xl text-gray-700 mb-4 font-semibold">
              No Theory Exam • No Road Test • No Waiting
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Officially Registered • Delivered in 5–7 Days
            </p>
            <Link
              href="/contact"
              className="inline-block bg-primary text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary/90 transition-all hover:scale-105 shadow-lg"
            >
              Start Application – €499
            </Link>
          </div>
        </div>
      </section>

      <TrustBar />

      {/* 3-Step Process */}
      <section className="py-20 bg-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Simple 3-Step Process
            </h2>
            <p className="text-xl text-gray-600">
              Get your EU driver's license in just a few days
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <StepCard
                key={index}
                icon={step.icon}
                step={step.step}
                title={step.title}
                description={step.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of satisfied drivers across Europe
          </p>
          <Link
            href="/contact"
            className="inline-block bg-accent text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-accent/90 transition-all hover:scale-105 shadow-lg"
          >
            Apply Now – €499
          </Link>
        </div>
      </section>
    </>
  );
}

