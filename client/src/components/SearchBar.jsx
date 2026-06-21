// client/src/components/SearchBar.jsx
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Search, X } from 'lucide-react';
import { getProducts } from '../redux/slices/productSlice';

const SearchBar = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const inputRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products } = useSelector((state) => state.products);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    // Auto-suggest based on search term
    if (searchTerm.length > 1 && products) {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 5));
    } else {
      setSuggestions([]);
    }
  }, [searchTerm, products]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      dispatch(getProducts({ search: searchTerm.trim() }));
      navigate(`/shop?search=${encodeURIComponent(searchTerm.trim())}`);
      onClose();
      setSearchTerm('');
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (productId) => {
    navigate(`/product/${productId}`);
    onClose();
    setSearchTerm('');
    setSuggestions([]);
  };

  if (!isOpen) return null;

  return (
    <div className="pb-4 border-t pt-4">
      <form onSubmit={handleSearch} className="relative">
        <input
          ref={inputRef}
          type="text"
          placeholder="Search products by name, category, or description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 pr-32 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
        />
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              className="text-gray-400 hover:text-gray-600 p-1"
            >
              <X size={18} />
            </button>
          )}
          <button
            type="submit"
            className="bg-primary text-white px-4 py-1.5 rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
          >
            <Search size={16} />
            Search
          </button>
        </div>
      </form>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="mt-2 bg-white border rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {suggestions.map((product) => (
            <div
              key={product._id}
              onClick={() => handleSuggestionClick(product._id)}
              className="px-4 py-2 hover:bg-gray-50 cursor-pointer flex items-center gap-3 border-b last:border-b-0"
            >
              {product.images && product.images[0] && (
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-10 h-10 object-cover rounded"
                />
              )}
              <div>
                <div className="font-medium">{product.name}</div>
                <div className="text-sm text-gray-500">${product.price}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* No results message */}
      {searchTerm.length > 1 && suggestions.length === 0 && (
        <div className="mt-2 p-3 text-gray-500 text-center border rounded-lg">
          No products found for "{searchTerm}"
        </div>
      )}
    </div>
  );
};

export default SearchBar;