interface CountryCardProps {
  country: string;
  flag: string;
  price: string;
}

export default function CountryCard({
  country,
  flag,
  price,
}: CountryCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all hover:scale-105 animate-fade-in">
      <div className="text-center">
        <div className="text-6xl mb-4">{flag}</div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{country}</h3>
        <p className="text-primary font-semibold text-lg mb-2">{price}</p>
        <p className="text-sm text-gray-600">100% Database Registered</p>
      </div>
    </div>
  );
}

