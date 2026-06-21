import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Share2, ArrowLeftRight, Heart, ShoppingCart } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const [hovered, setHovered] = useState(false);
  const dispatch = useDispatch();

  const discountedPrice = product.discount
    ? product.price - (product.price * product.discount) / 100
    : product.price;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({
      productId: product._id,
      quantity: 1,
      size: product.sizes[0]?.name || '',
      color: product.colors[0]?.name || ''
    }));
    toast.success('Added to cart!');
  };

  return (
    <div
      className="group relative bg-gray-light"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link to={`/product/${product._id}`}>
        {/* Image */}
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Badges */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            {product.discount > 0 && (
              <span className="bg-red-400 text-white text-xs font-medium px-3 py-1 rounded-full">
                -{product.discount}%
              </span>
            )}
            {product.isNew && (
              <span className="bg-teal-400 text-white text-xs font-medium px-3 py-1 rounded-full">
                New
              </span>
            )}
          </div>

          {/* Hover Overlay */}
          {hovered && (
            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center gap-3 transition-opacity">
              <button
                onClick={handleAddToCart}
                className="bg-white text-primary px-6 py-2 font-medium hover:bg-primary hover:text-white transition-colors"
              >
                Add to cart
              </button>
              <div className="flex gap-4 text-white">
                <button className="flex items-center gap-1 hover:text-primary transition-colors">
                  <Share2 size={16} /> Share
                </button>
                <button className="flex items-center gap-1 hover:text-primary transition-colors">
                  <ArrowLeftRight size={16} /> Compare
                </button>
                <button className="flex items-center gap-1 hover:text-primary transition-colors">
                  <Heart size={16} /> Like
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
          <p className="text-gray-dark text-sm mb-2">{product.description.slice(0, 30)}...</p>
          <div className="flex items-center gap-3">
            <span className="font-semibold">
              Rp {discountedPrice.toLocaleString('id-ID')}
            </span>
            {product.comparePrice > 0 && (
              <span className="text-gray line-through text-sm">
                Rp {product.comparePrice.toLocaleString('id-ID')}
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;