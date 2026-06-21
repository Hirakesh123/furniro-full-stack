import { Trophy, ShieldCheck, Truck, Headphones } from 'lucide-react';

const features = [
  {
    icon: Trophy,
    title: 'High Quality',
    description: 'crafted from top materials'
  },
  {
    icon: ShieldCheck,
    title: 'Warranty Protection',
    description: 'Over 2 years'
  },
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'Order over 150 $'
  },
  {
    icon: Headphones,
    title: '24 / 7 Support',
    description: 'Dedicated support'
  }
];

const FeaturesBar = () => {
  return (
    <section className="bg-secondary-light py-12">
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="flex items-center gap-4">
              <feature.icon size={40} strokeWidth={1.5} />
              <div>
                <h4 className="font-semibold text-lg">{feature.title}</h4>
                <p className="text-gray-dark text-sm">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesBar;