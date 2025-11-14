import CountryCard from "@/components/CountryCard";

const countries = [
  { country: "Germany", flag: "🇩🇪", price: "Category B License – €499" },
  { country: "France", flag: "🇫🇷", price: "Category B License – €499" },
  { country: "Italy", flag: "🇮🇹", price: "Category B License – €499" },
  { country: "Spain", flag: "🇪🇸", price: "Category B License – €499" },
  { country: "Netherlands", flag: "🇳🇱", price: "Category B License – €499" },
  { country: "Poland", flag: "🇵🇱", price: "Category B License – €499" },
];

export const metadata = {
  title: "EU Driver's License Services | EuroFastLicense",
  description:
    "Get your Category B driver's license for Germany, France, Italy, Spain, Netherlands, and Poland. 100% database registered.",
};

export default function ServicesPage() {
  return (
    <div className="py-20 bg-bg min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            EU Driver's License Services
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We provide fully registered Category B driver's licenses for EU
            residents only
          </p>
        </div>

        {/* Banner */}
        <div className="bg-primary text-white rounded-xl p-6 mb-12 text-center max-w-4xl mx-auto">
          <p className="text-lg font-semibold">
            ⚠️ We only serve EU residents with valid EU address
          </p>
        </div>

        {/* Country Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {countries.map((country, index) => (
            <CountryCard
              key={index}
              country={country.country}
              flag={country.flag}
              price={country.price}
            />
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-white rounded-xl shadow-lg p-8 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            What's Included
          </h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-primary mr-2">✓</span>
              <span>
                Fully registered in the national driver's license database
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-2">✓</span>
              <span>Official Category B license (passenger vehicles)</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-2">✓</span>
              <span>DHL Express delivery in 5-7 business days</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-2">✓</span>
              <span>100% legal and verifiable</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-2">✓</span>
              <span>GDPR compliant processing</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

