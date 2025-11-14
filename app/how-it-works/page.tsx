import { Calendar, CheckCircle, Lock, Truck } from "lucide-react";

const timeline = [
  {
    day: "Day 1",
    title: "Submit Form",
    description: "Complete and submit your secure application form",
    icon: CheckCircle,
  },
  {
    day: "Day 2",
    title: "Verification & Payment",
    description: "We verify your details and process your payment",
    icon: Lock,
  },
  {
    day: "Day 3–5",
    title: "Database Registration",
    description: "Your license is registered in the national database",
    icon: Calendar,
  },
  {
    day: "Day 6–7",
    title: "DHL Delivery",
    description: "Your license is delivered to your registered address",
    icon: Truck,
  },
];

export const metadata = {
  title: "How It Works | EuroFastLicense",
  description:
    "Learn how we process your EU driver's license application in 5-7 days. Secure API integration with national registries.",
};

export default function HowItWorksPage() {
  return (
    <div className="py-20 bg-bg min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            How It Works
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Your EU driver's license delivered in 5–7 days
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="space-y-8">
            {timeline.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="flex items-start space-x-6 bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow animate-fade-in"
                >
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center space-x-4 mb-2">
                      <span className="text-primary font-bold text-lg">
                        {item.day}
                      </span>
                      <h3 className="text-2xl font-bold text-gray-900">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Process Diagram */}
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-4xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Secure Registration Process
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
            <div className="text-center">
              <div className="bg-primary/10 rounded-lg p-4 mb-2">
                <span className="text-2xl font-bold text-primary">
                  Your Application
                </span>
              </div>
            </div>
            <div className="text-3xl text-primary">→</div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-lg p-4 mb-2">
                <span className="text-2xl font-bold text-primary">
                  Secure API
                </span>
              </div>
            </div>
            <div className="text-3xl text-primary">→</div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-lg p-4 mb-2">
                <span className="text-2xl font-bold text-primary">
                  National Registry
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Security Badge */}
        <div className="bg-gradient-to-r from-primary to-primary/80 text-white rounded-xl p-8 max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <Lock className="h-12 w-12" />
            <h3 className="text-3xl font-bold">AES-256 Encryption</h3>
          </div>
          <p className="text-lg opacity-90">
            All data is encrypted using military-grade AES-256 encryption
            before transmission to national registries
          </p>
        </div>
      </div>
    </div>
  );
}

