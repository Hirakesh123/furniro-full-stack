import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Star, Facebook, Linkedin, Twitter } from 'lucide-react';
import { toast } from 'react-toastify';
import { getProductById, getRelatedProducts, clearProduct } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';
import ProductCard from '../components/ProductCard';
import Breadcrumb from '../components/Breadcrumb';

const SingleProduct = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { product, related, loading } = useSelector((state) => state.products);
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    dispatch(getProductById(id));
    dispatch(getRelatedProducts(id));
    return () => dispatch(clearProduct());
  }, [dispatch, id]);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]?.name || '');
      setSelectedColor(product.colors[0]?.name || '');
    }
  }, [product]);

  if (loading || !product) {
    return <div className="container-custom py-20 text-center">Loading...</div>;
  }

  const handleAddToCart = () => {
    dispatch(addToCart({
      productId: product._id,
      quantity,
      size: selectedSize,
      color: selectedColor
    }));
    toast.success('Added to cart!');
  };

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'additional', label: 'Additional Information' },
    { id: 'reviews', label: `Reviews [${product.numReviews}]` }
  ];

  return (
    <div>
      <Breadcrumb items={[
        { label: 'Home', path: '/' },
        { label: 'Shop', path: '/shop' },
        { label: product.name }
      ]} />

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Images */}
            <div className="flex gap-4">
              <div className="flex flex-col gap-4">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      selectedImage === index ? 'border-primary' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
              <div className="flex-1 aspect-square rounded-lg overflow-hidden bg-gray-light">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Info */}
            <div>
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              <p className="text-2xl text-gray mb-4">
                Rs. {product.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </p>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray'}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-dark">{product.numReviews} Customer Review</span>
              </div>

              <p className="text-gray-dark mb-6">{product.description}</p>

              {/* Size */}
              <div className="mb-6">
                <p className="text-sm text-gray mb-2">Size</p>
                <div className="flex gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size.name}
                      onClick={() => setSelectedSize(size.name)}
                      className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-medium ${
                        selectedSize === size.name
                          ? 'bg-primary text-white'
                          : 'bg-secondary-light text-dark hover:bg-primary hover:text-white'
                      }`}
                    >
                      {size.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color */}
              <div className="mb-6">
                <p className="text-sm text-gray mb-2">Color</p>
                <div className="flex gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-8 h-8 rounded-full border-2 ${
                        selectedColor === color.name ? 'border-dark' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 hover:bg-gray-light"
                  >-</button>
                  <span className="px-4 py-3 min-w-[50px] text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-3 hover:bg-gray-light"
                  >+</button>
                </div>
                <button
                  onClick={handleAddToCart}
                  className="flex-1 border border-dark py-3 rounded-lg hover:bg-dark hover:text-white transition-colors"
                >
                  Add To Cart
                </button>
                <Link
                  to="/comparison"
                  className="flex-1 border border-dark py-3 rounded-lg text-center hover:bg-dark hover:text-white transition-colors"
                >
                  + Compare
                </Link>
              </div>

              {/* Meta */}
              <div className="border-t pt-6 space-y-2 text-sm">
                <div className="flex">
                  <span className="w-24 text-gray">SKU</span>
                  <span>: {product.sku}</span>
                </div>
                <div className="flex">
                  <span className="w-24 text-gray">Category</span>
                  <span>: {product.category}</span>
                </div>
                <div className="flex">
                  <span className="w-24 text-gray">Tags</span>
                  <span>: {product.tags.join(', ')}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-24 text-gray">Share</span>
                  <span className="flex gap-3">
                    : <Facebook size={18} className="cursor-pointer hover:text-primary" />
                    <Linkedin size={18} className="cursor-pointer hover:text-primary" />
                    <Twitter size={18} className="cursor-pointer hover:text-primary" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="border-t">
        <div className="container-custom py-12">
          <div className="flex justify-center gap-8 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-lg font-medium pb-2 ${
                  activeTab === tab.id
                    ? 'text-dark border-b-2 border-dark'
                    : 'text-gray'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="max-w-4xl mx-auto">
            {activeTab === 'description' && (
              <div className="text-gray-dark leading-relaxed space-y-4">
                <p>{product.description}</p>
                <p>Embodying the raw, wayward spirit of rock 'n' roll, the Kilburn portable active stereo speaker takes the unmistakable look and sound of Marshall, unplugs the chords, and takes the show on the road.</p>
                <p>Weighing in under 7 pounds, the Kilburn is a lightweight piece of vintage styled engineering. Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound that is both articulate and pronounced.</p>
              </div>
            )}
            {activeTab === 'additional' && (
              <div className="text-gray-dark">
                <p>Weight: {product.dimensions?.weight} kg</p>
                <p>Dimensions: {product.dimensions?.width} x {product.dimensions?.height} x {product.dimensions?.depth} cm</p>
                <p>Material: {product.material}</p>
              </div>
            )}
            {activeTab === 'reviews' && (
              <div className="text-gray-dark">
                {product.reviews.length === 0 ? (
                  <p>No reviews yet.</p>
                ) : (
                  product.reviews.map((review) => (
                    <div key={review._id} className="border-b py-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium">{review.name}</span>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className={i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray'}
                            />
                          ))}
                        </div>
                      </div>
                      <p>{review.comment}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="section-padding border-t">
          <div className="container-custom">
            <h2 className="text-3xl font-bold text-center mb-12">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((product) => (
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
      )}
    </div>
  );
};

export default SingleProduct;