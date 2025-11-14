import { LucideIcon } from "lucide-react";

interface StepCardProps {
  icon: LucideIcon;
  step: number;
  title: string;
  description: string;
}

export default function StepCard({
  icon: Icon,
  step,
  title,
  description,
}: StepCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow animate-fade-in">
      <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4 mx-auto">
        <Icon className="h-8 w-8 text-primary" />
      </div>
      <div className="text-center">
        <div className="text-sm font-semibold text-primary mb-2">
          Step {step}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}

