import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Breadcrumb from '../components/Breadcrumb';
import FeaturesBar from '../components/FeaturesBar';
import { clearCart } from '../redux/slices/cartSlice';
import { createOrder } from '../redux/slices/orderSlice'; // ✅ Add this import

const CheckoutPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, totalPrice } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    company: '',
    country: 'Sri Lanka',
    address: '',
    city: '',
    state: 'Western Province',
    zipCode: '',
    phone: '',
    email: '',
    additionalInfo: '',
    paymentMethod: 'Direct Bank Transfer'
  });

  const [loading, setLoading] = useState(false); // ✅ Add loading state

  if (!userInfo) {
    return (
      <div className="container-custom py-20 text-center">
        <p className="text-xl mb-4">Please login to checkout</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-custom py-20 text-center">
        <p className="text-xl mb-4">Your cart is empty</p>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Updated handleSubmit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Build order items with correct fields
      const orderItems = items.map(item => ({
        product: item.product._id,
        name: item.product.name,
        price: item.product.price,
        image: item.product.images && item.product.images.length > 0 
          ? item.product.images[0] 
          : '',
        quantity: item.quantity,
        size: item.size || null,
        color: item.color || null
      }));

      // Format shipping address to match backend expectations
      const shippingAddress = {
        firstName: formData.firstName,  // ✅ Added
        lastName: formData.lastName,    // ✅ Added
        address: formData.address,      // ✅ Added
        city: formData.city,
        state: formData.state,
        zipCode: formData.zipCode,
        country: formData.country,
        phone: formData.phone
      };

      // Use Redux dispatch instead of axios directly
      const result = await dispatch(createOrder({
        shippingAddress,
        paymentMethod: formData.paymentMethod
      })).unwrap();

      // Clear cart after successful order
      dispatch(clearCart());
      toast.success('Order placed successfully!');
      
      // Navigate to order details page
      navigate(`/orders/${result._id}`);
      
    } catch (error) {
      toast.error(error || 'Failed to place order');
      console.error('Order error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="relative h-64 bg-gray-light">
        <img
          src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1400"
          alt="Checkout"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="text-4xl font-bold mb-2">Checkout</h1>
          <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Checkout' }]} />
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Billing Details */}
            <div>
              <h2 className="text-2xl font-bold mb-8">Billing details</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full border rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="w-full border rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Company Name (Optional)</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Country / Region</label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
                  >
                    <option>Sri Lanka</option>
                    <option>India</option>
                    <option>USA</option>
                    <option>UK</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Street address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Town / City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Province</label>
                  <select
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
                  >
                    <option>Western Province</option>
                    <option>Central Province</option>
                    <option>Southern Province</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">ZIP code</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <input
                    type="text"
                    name="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={handleChange}
                    placeholder="Additional information"
                    className="w-full border rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-secondary-light p-8 rounded-lg">
                <div className="flex justify-between mb-4 font-semibold">
                  <span>Product</span>
                  <span>Subtotal</span>
                </div>
                
                {items.map((item) => (
                  <div key={item._id} className="flex justify-between py-2 text-sm">
                    <span className="text-gray-dark">
                      {item.product.name} <span className="text-primary">x {item.quantity}</span>
                    </span>
                    <span>
                      Rs. {((item.product?.price || 0) * item.quantity).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                ))}

                <div className="flex justify-between py-2 border-t mt-4">
                  <span>Subtotal</span>
                  <span>Rs. {totalPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>

                <div className="flex justify-between py-2 font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary">
                    Rs. {totalPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>

                <div className="mt-6 space-y-3">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Direct Bank Transfer"
                      checked={formData.paymentMethod === 'Direct Bank Transfer'}
                      onChange={handleChange}
                      className="mt-1"
                    />
                    <div>
                      <span className="font-medium">Direct Bank Transfer</span>
                      <p className="text-sm text-gray-dark mt-1">
                        Make your payment directly into our bank account. Please use your Order ID as the payment reference.
                      </p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Cash On Delivery"
                      checked={formData.paymentMethod === 'Cash On Delivery'}
                      onChange={handleChange}
                    />
                    <span>Cash On Delivery</span>
                  </label>
                </div>

                <p className="text-sm text-gray-dark mt-6">
                  Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our <a href="#" className="font-bold underline">privacy policy</a>.
                </p>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full border border-dark py-3 rounded-lg mt-6 hover:bg-dark hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Placing Order...' : 'Place order'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      <FeaturesBar />
    </div>
  );
};

export default CheckoutPage;