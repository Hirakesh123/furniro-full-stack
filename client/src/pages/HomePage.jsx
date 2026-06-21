import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { getFeaturedProducts } from '../redux/slices/productSlice';
import ProductCard from '../components/ProductCard';
import FeaturesBar from '../components/FeaturesBar';

const categories = [
  { name: 'Dining', image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=400' },
  { name: 'Living', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400' },
  { name: 'Bedroom', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400' }
];

const roomInspirations = [
  {
    id: 1,
    title: 'Inner Peace',
    category: 'Bed Room',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600'
  },
  {
    id: 2,
    title: 'Cozy Corner',
    category: 'Living Room',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600'
  },
  {
    id: 3,
    title: 'Modern Dining',
    category: 'Dining Room',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600'
  }
];

const instagramImages = [
  'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300',
  'https://images.unsplash.com/photo-1513519245088-0e12902e35a6?w=300',
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=300',
  'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=300',
  'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300',
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=300',
  'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300',
  'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=300'
];

const HomePage = () => {
  const dispatch = useDispatch();
  const { featured } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(getFeaturedProducts());
  }, [dispatch]);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] lg:h-[700px]">
        <img
          src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1400"
          alt="Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/80" />
        <div className="absolute inset-0 flex items-center justify-end">
          <div className="container-custom">
            <div className="max-w-lg ml-auto mr-0 lg:mr-12 bg-secondary/90 p-8 lg:p-12 rounded-lg">
              <p className="text-sm font-medium tracking-wider mb-4">New Arrival</p>
              <h1 className="text-4xl lg:text-5xl font-bold text-primary mb-4 leading-tight">
                Discover Our<br />New Collection
              </h1>
              <p className="text-gray-dark mb-8">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
              </p>
              <Link to="/shop" className="btn-primary inline-block">
                BUY NOW
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Browse The Range */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Browse The Range</h2>
            <p className="text-gray-dark">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Link key={cat.name} to={`/shop?category=${cat.name}`} className="group">
                <div className="aspect-[3/4] rounded-lg overflow-hidden mb-4">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-center text-xl font-semibold">{cat.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Products */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">Our Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/shop" className="btn-outline inline-block">
              Show More
            </Link>
          </div>
        </div>
      </section>

      {/* Room Inspiration */}
      <section className="section-padding bg-secondary-light">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-4 leading-tight">
                50+ Beautiful rooms<br />inspiration
              </h2>
              <p className="text-gray-dark mb-8">
                Our designer already made a lot of beautiful prototype of rooms that inspire you
              </p>
              <Link to="/shop" className="btn-primary inline-block">
                Explore More
              </Link>
            </div>
            <div className="relative">
              <Swiper
                modules={[Pagination, Navigation]}
                pagination={{ clickable: true }}
                navigation
                className="rounded-lg overflow-hidden"
              >
                {roomInspirations.map((room) => (
                  <SwiperSlide key={room.id}>
                    <div className="relative aspect-[4/5]">
                      <img
                        src={room.image}
                        alt={room.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-8 left-8 bg-white/90 p-6 rounded-lg">
                        <p className="text-sm text-gray-dark mb-1">
                          0{room.id} — {room.category}
                        </p>
                        <h3 className="text-xl font-semibold">{room.title}</h3>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Gallery */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="text-gray-dark mb-2">Share your setup with</p>
            <h2 className="text-3xl font-bold">#FuniroFurniture</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {instagramImages.map((img, index) => (
              <div
                key={index}
                className={`aspect-square overflow-hidden rounded-lg ${
                  index === 0 || index === 4 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
              >
                <img
                  src={img}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeaturesBar />
    </div>
  );
};

export default HomePage;