import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { getCart, updateCartItem, removeFromCart } from '../redux/slices/cartSlice';
import Breadcrumb from '../components/Breadcrumb';
import FeaturesBar from '../components/FeaturesBar';

const CartPage = () => {
  const dispatch = useDispatch();
  const { items, totalPrice } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    if (userInfo) dispatch(getCart());
  }, [dispatch, userInfo]);

  const handleQuantityChange = (itemId, newQty) => {
    if (newQty > 0) {
      dispatch(updateCartItem({ itemId, quantity: newQty }));
    }
  };

  return (
    <div>
      {/* Hero */}
      <div className="relative h-64 bg-gray-light">
        <img
          src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1400"
          alt="Cart"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="text-4xl font-bold mb-2">Cart</h1>
          <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Cart' }]} />
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          {items.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl mb-4">Your cart is empty</p>
              <Link to="/shop" className="btn-primary inline-block">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="bg-secondary-light rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left">
                        <th className="p-4"></th>
                        <th className="p-4">Product</th>
                        <th className="p-4">Price</th>
                        <th className="p-4">Quantity</th>
                        <th className="p-4">Subtotal</th>
                        <th className="p-4"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item) => (
                        <tr key={item._id} className="border-t border-gray-200">
                          <td className="p-4">
                            <img
                              src={item.product?.images?.[0] || item.image}
                              alt={item.name}
                              className="w-20 h-20 object-cover rounded-lg"
                            />
                          </td>
                          <td className="p-4">
                            <p className="font-medium">{item.name}</p>
                            {item.size && <p className="text-sm text-gray">Size: {item.size}</p>}
                            {item.color && <p className="text-sm text-gray">Color: {item.color}</p>}
                          </td>
                          <td className="p-4 text-gray">
                            Rs. {item.product?.price?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                          </td>
                          <td className="p-4">
                            <input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) => handleQuantityChange(item._id, Number(e.target.value))}
                              className="w-16 text-center border rounded p-1"
                            />
                          </td>
                          <td className="p-4 font-medium">
                            Rs. {((item.product?.price || 0) * item.quantity).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                          </td>
                          <td className="p-4">
                            <button
                              onClick={() => dispatch(removeFromCart(item._id))}
                              className="text-primary hover:text-red-500"
                            >
                              <Trash2 size={18} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Cart Totals */}
              <div className="lg:col-span-1">
                <div className="bg-secondary-light p-8 rounded-lg">
                  <h2 className="text-2xl font-bold mb-6 text-center">Cart Totals</h2>
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="text-gray">
                        Rs. {totalPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span className="text-primary">
                        Rs. {totalPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                  <Link
                    to="/checkout"
                    className="block w-full border border-dark text-center py-3 rounded-lg hover:bg-dark hover:text-white transition-colors"
                  >
                    Check Out
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <FeaturesBar />
    </div>
  );
};

export default CartPage;