import { useEffect } from 'react';
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';
import Breadcrumb from '../components/Breadcrumb';
import { addToCart } from '../redux/slices/cartSlice';

const WishlistPage = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchWishlist = async () => {
      if (!userInfo) return;
      try {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const { data } = await axios.get('/api/users/profile', config);
        setWishlistItems(data.wishlist || []);
        setLoading(false);
      } catch (error) {
        toast.error('Failed to load wishlist');
        setLoading(false);
      }
    };
    fetchWishlist();
  }, [userInfo]);

  const handleRemove = async (productId) => {
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      await axios.post(`/api/users/wishlist/${productId}`, {}, config);
      setWishlistItems(wishlistItems.filter(item => item._id !== productId));
      toast.success('Removed from wishlist');
    } catch (error) {
      toast.error('Failed to remove');
    }
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart({
      productId: product._id,
      quantity: 1,
      size: product.sizes[0]?.name || '',
      color: product.colors[0]?.name || ''
    }));
    toast.success('Added to cart!');
  };

  if (!userInfo) {
    return (
      <div className="container-custom py-20 text-center">
        <Heart size={48} className="mx-auto mb-4 text-gray" />
        <h2 className="text-2xl font-bold mb-4">Please Login</h2>
        <p className="text-gray-dark mb-6">Login to view and manage your wishlist</p>
        <Link to="/login" className="btn-primary inline-block">Login</Link>
      </div>
    );
  }

  return (
    <div>
      <div className="relative h-64 bg-gray-light">
        <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1400" alt="Wishlist" className="w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="text-4xl font-bold mb-2">My Wishlist</h1>
          <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Wishlist' }]} />
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          {loading ? (
            <div className="text-center py-20">Loading...</div>
          ) : wishlistItems.length === 0 ? (
            <div className="text-center py-20">
              <Heart size={48} className="mx-auto mb-4 text-gray" />
              <h2 className="text-2xl font-bold mb-4">Your Wishlist is Empty</h2>
              <p className="text-gray-dark mb-6">Save items you love to your wishlist</p>
              <Link to="/shop" className="btn-primary inline-block">Start Shopping</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlistItems.map((product) => (
                <div key={product._id} className="bg-gray-light rounded-lg overflow-hidden group">
                  <div className="relative aspect-[4/5]">
                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                    <button
                      onClick={() => handleRemove(product._id)}
                      className="absolute top-4 right-4 bg-white p-2 rounded-full shadow hover:bg-red-50 text-red-500"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold mb-2">{product.name}</h3>
                    <p className="text-primary font-medium mb-4">Rp {product.price.toLocaleString()}</p>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-full flex items-center justify-center gap-2 border border-dark py-2 rounded hover:bg-dark hover:text-white transition-colors"
                    >
                      <ShoppingCart size={18} /> Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default WishlistPage;