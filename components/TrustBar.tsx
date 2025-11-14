import { Shield, Lock, CheckCircle, Users } from "lucide-react";

export default function TrustBar() {
  const trustItems = [
    { icon: Lock, text: "SSL Secure" },
    { icon: Shield, text: "GDPR Compliant" },
    { icon: CheckCircle, text: "EU Registered" },
    { icon: Users, text: "10K+ Drivers" },
  ];

  return (
    <div className="bg-white border-y border-gray-200 py-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex items-center justify-center space-x-2 text-gray-700"
              >
                <Icon className="h-5 w-5 text-primary" />
                <span className="font-medium text-sm md:text-base">
                  {item.text}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

