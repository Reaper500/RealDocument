import { Shield, Lock, FileText, Mail, Trash2, Download } from "lucide-react";

export const metadata = {
  title: "Privacy Policy – GDPR Compliant | EuroFastLicense",
  description:
    "Your data is protected with EU GDPR compliance. Learn how we collect, use, and secure your personal information.",
};

export default function PrivacyPage() {
  const sections = [
    {
      icon: FileText,
      title: "Data Collected",
      content: [
        "Full Name",
        "Date of Birth",
        "Photograph (for license)",
        "Residential Address (EU only)",
        "Email Address",
        "Phone Number (optional)",
      ],
    },
    {
      icon: Shield,
      title: "Usage",
      content: [
        "Data is used exclusively for driver's license registration",
        "No third-party sharing without explicit consent",
        "No marketing communications unless opted in",
        "Data processed in accordance with EU regulations",
      ],
    },
    {
      icon: Lock,
      title: "Security",
      content: [
        "AES-256 encryption for data at rest",
        "TLS 1.3 for data in transit",
        "Secure API connections to national registries",
        "Regular security audits and penetration testing",
      ],
    },
    {
      icon: Trash2,
      title: "Retention",
      content: [
        "Personal data retained for 30 days after license delivery",
        "Automated deletion after retention period",
        "No long-term storage of sensitive information",
        "Compliance with EU data retention laws",
      ],
    },
    {
      icon: Download,
      title: "Your Rights",
      content: [
        "Right to access your personal data",
        "Right to rectification of inaccurate data",
        "Right to erasure (right to be forgotten)",
        "Right to data portability",
        "Right to object to processing",
        "Right to lodge a complaint with supervisory authority",
      ],
    },
  ];

  return (
    <div className="py-20 bg-bg min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Shield className="h-16 w-16 text-primary" />
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Your Data is Protected
          </h1>
          <p className="text-2xl text-gray-600">EU GDPR Compliant</p>
        </div>

        {/* Sections */}
        <div className="max-w-4xl mx-auto space-y-8">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 animate-fade-in"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {section.title}
                  </h2>
                </div>
                <ul className="space-y-3">
                  {section.content.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="flex items-start text-gray-700"
                    >
                      <span className="text-primary mr-2 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Contact Section */}
        <div className="mt-16 bg-primary text-white rounded-xl p-8 max-w-4xl mx-auto">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <Mail className="h-8 w-8" />
            <h2 className="text-3xl font-bold">Contact Our Data Protection Officer</h2>
          </div>
          <div className="text-center space-y-4">
            <p className="text-lg">
              <strong>Email:</strong> privacy@eurofastlicense.eu
            </p>
            <p className="text-lg">
              <strong>DPO Registration:</strong> EU-DPO-2025-784512
            </p>
            <p className="text-sm opacity-90 mt-4">
              For any questions regarding data protection, privacy rights, or to
              exercise your GDPR rights, please contact our Data Protection
              Officer.
            </p>
          </div>
        </div>

        {/* Last Updated */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>Last Updated: {new Date().toLocaleDateString("en-EU")}</p>
        </div>
      </div>
    </div>
  );
}

