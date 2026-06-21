import { Award, Users, Truck, Heart } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import FeaturesBar from '../components/FeaturesBar';

const stats = [
  { icon: Award, label: 'Years Experience', value: '10+' },
  { icon: Users, label: 'Happy Customers', value: '50K+' },
  { icon: Truck, label: 'Products Delivered', value: '100K+' },
  { icon: Heart, label: '5-Star Reviews', value: '25K+' }
];

const team = [
  { name: 'John Smith', role: 'CEO & Founder', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300' },
  { name: 'Sarah Johnson', role: 'Design Director', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300' },
  { name: 'Mike Chen', role: 'Head of Operations', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300' }
];

const AboutPage = () => {
  return (
    <div>
      <div className="relative h-64 bg-gray-light">
        <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1400" alt="About" className="w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="text-4xl font-bold mb-2">About Us</h1>
          <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'About' }]} />
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold mb-6">We Create Furniture With Love</h2>
              <p className="text-gray-dark leading-relaxed mb-6">
                Furniro is a premium furniture brand dedicated to crafting beautiful, functional pieces that transform houses into homes. Founded in 2013, we've grown from a small workshop to an international brand serving customers worldwide.
              </p>
              <p className="text-gray-dark leading-relaxed">
                Our mission is simple: to make high-quality, designer furniture accessible to everyone. We believe that great design shouldn't be a luxury—it should be a standard.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400" alt="Showroom" className="rounded-lg" />
              <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400" alt="Workshop" className="rounded-lg mt-8" />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center p-6 bg-secondary-light rounded-lg">
                <stat.icon size={40} className="mx-auto mb-4 text-primary" />
                <h3 className="text-3xl font-bold mb-2">{stat.value}</h3>
                <p className="text-gray-dark">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Team */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Team</h2>
            <p className="text-gray-dark max-w-2xl mx-auto">Meet the passionate people behind Furniro who make it all possible.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <img src={member.image} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
                <h3 className="font-semibold text-lg">{member.name}</h3>
                <p className="text-gray-dark">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeaturesBar />
    </div>
  );
};

export default AboutPage;