import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { X, Trash2 } from 'lucide-react';
import { closeSidebar, getCart, removeFromCart } from '../redux/slices/cartSlice';

const CartSidebar = () => {
  const { items, totalPrice, sidebarOpen } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    if (userInfo) {
      dispatch(getCart());
    }
  }, [dispatch, userInfo]);

  if (!sidebarOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50"
        onClick={() => dispatch(closeSidebar())}
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-xl flex flex-col">
        <div className="p-6 border-b flex items-center justify-between">
          <h2 className="text-xl font-semibold">Shopping Cart</h2>
          <button onClick={() => dispatch(closeSidebar())}>
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <p className="text-center text-gray-dark mt-10">Your cart is empty</p>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item._id} className="flex gap-4">
                  <img
                    src={item.product?.images?.[0] || item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg bg-gray-light"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium">{item.name}</h4>
                    <p className="text-sm text-gray-dark">
                      {item.quantity} x{' '}
                      <span className="text-primary">
                        Rp {item.product?.price?.toLocaleString('id-ID')}
                      </span>
                    </p>
                  </div>
                  <button
                    onClick={() => dispatch(removeFromCart(item._id))}
                    className="text-gray hover:text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t">
            <div className="flex justify-between mb-4">
              <span>Subtotal</span>
              <span className="text-primary font-semibold">
                Rp {totalPrice.toLocaleString('id-ID')}
              </span>
            </div>
            <div className="flex gap-3">
              <Link
                to="/cart"
                onClick={() => dispatch(closeSidebar())}
                className="flex-1 border border-dark text-center py-3 rounded-lg hover:bg-dark hover:text-white transition-colors"
              >
                Cart
              </Link>
              <Link
                to="/checkout"
                onClick={() => dispatch(closeSidebar())}
                className="flex-1 border border-dark text-center py-3 rounded-lg hover:bg-dark hover:text-white transition-colors"
              >
                Checkout
              </Link>
              <Link
                to="/comparison"
                onClick={() => dispatch(closeSidebar())}
                className="flex-1 border border-dark text-center py-3 rounded-lg hover:bg-dark hover:text-white transition-colors"
              >
                Comparison
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;