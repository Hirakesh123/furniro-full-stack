import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, ChevronDown } from 'lucide-react';
import axios from 'axios';
import Breadcrumb from '../components/Breadcrumb';

const ProductComparison = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [allProducts, setAllProducts] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    // Load initial comparison products (Asgaard and Outdoor Sofa)
    const fetchProducts = async () => {
      try {
        const { data } = await axios.post('/api/products/compare', {
          ids: ['657000000000000000000001', '657000000000000000000002'] // Replace with actual IDs
        });
        setProducts(data);
        setLoading(false);
      } catch (error) {
        // Fallback demo data
        setProducts([
          {
            _id: '1',
            name: 'Asgaard Sofa',
            price: 250000,
            rating: 4.7,
            numReviews: 204,
            images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400'],
            sku: 'SS001',
            category: 'Sofa',
            material: 'Solid Wood',
            dimensions: { width: 265.32, height: 76, depth: 167.76, weight: 45 }
          },
          {
            _id: '2',
            name: 'Outdoor Sofa Set',
            price: 224000,
            rating: 4.2,
            numReviews: 145,
            images: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400'],
            sku: 'DTUBLIGRBL568',
            category: 'Sofa',
            material: 'Solid Wood',
            dimensions: { width: 265.32, height: 76, depth: 167.76, weight: 65 }
          }
        ]);
        setLoading(false);
      }
    };

    const fetchAll = async () => {
      try {
        const { data } = await axios.get('/api/products?limit=100');
        setAllProducts(data.products);
      } catch (error) {
        setAllProducts([]);
      }
    };

    fetchProducts();
    fetchAll();
  }, []);

  const addProduct = (product) => {
    if (products.length < 3 && !products.find(p => p._id === product._id)) {
      setProducts([...products, product]);
    }
    setShowDropdown(false);
  };

  const removeProduct = (id) => {
    setProducts(products.filter(p => p._id !== id));
  };

  const comparisonFields = [
    { label: 'Sales Package', key: 'salesPackage', default: '1 sectional sofa' },
    { label: 'Model Number', key: 'sku' },
    { label: 'Secondary Material', key: 'material', default: 'Solid Wood' },
    { label: 'Configuration', key: 'configuration', default: 'L-shaped' },
    { label: 'Upholstery Material', key: 'upholstery', default: 'Fabric + Cotton' },
    { label: 'Upholstery Color', key: 'color', default: 'Bright Grey & Lion' }
  ];

  if (loading) return <div className="container-custom py-20 text-center">Loading...</div>;

  return (
    <div>
      {/* Hero */}
      <div className="relative h-64 bg-gray-light">
        <img
          src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1400"
          alt="Comparison"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="text-4xl font-bold mb-2">Product Comparison</h1>
          <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Comparison' }]} />
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr>
                  <th className="text-left p-4 align-top w-1/5">
                    <h3 className="text-xl font-bold mb-4">Go to Product page for more Products</h3>
                    <Link to="/shop" className="text-primary underline">View More</Link>
                  </th>
                  {products.map((product) => (
                    <th key={product._id} className="p-4 align-top w-1/5">
                      <div className="relative">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full aspect-square object-cover rounded-lg mb-4 bg-gray-light"
                        />
                        <button
                          onClick={() => removeProduct(product._id)}
                          className="absolute top-2 right-2 bg-red-500 text-white w-6 h-6 rounded-full text-sm"
                        >
                          ×
                        </button>
                      </div>
                      <h4 className="font-semibold">{product.name}</h4>
                      <p className="text-primary font-medium">Rs. {product.price.toLocaleString()}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="font-medium">{product.rating}</span>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className={i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray'}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray">{product.numReviews} Review</span>
                      </div>
                    </th>
                  ))}
                  <th className="p-4 align-top w-1/5">
                    <h4 className="font-semibold mb-4">Add A Product</h4>
                    <div className="relative">
                      <button
                        onClick={() => setShowDropdown(!showDropdown)}
                        className="w-full bg-primary text-white px-4 py-2 rounded flex items-center justify-between"
                      >
                        Choose a Product <ChevronDown size={16} />
                      </button>
                      {showDropdown && (
                        <div className="absolute top-full left-0 right-0 bg-white shadow-lg rounded-lg mt-1 max-h-60 overflow-y-auto z-10 border">
                          {allProducts.map((p) => (
                            <button
                              key={p._id}
                              onClick={() => addProduct(p)}
                              className="w-full text-left px-4 py-2 hover:bg-gray-light"
                            >
                              {p.name}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={products.length + 2} className="p-4">
                    <h3 className="text-xl font-bold">General</h3>
                  </td>
                </tr>
                {comparisonFields.map((field) => (
                  <tr key={field.key} className="border-t">
                    <td className="p-4 font-medium">{field.label}</td>
                    {products.map((product) => (
                      <td key={product._id} className="p-4">
                        {product[field.key] || field.default || '-'}
                      </td>
                    ))}
                    <td></td>
                  </tr>
                ))}
                <tr>
                  <td colSpan={products.length + 2} className="p-4">
                    <h3 className="text-xl font-bold">Dimensions</h3>
                  </td>
                </tr>
                {['width', 'height', 'depth', 'weight'].map((dim) => (
                  <tr key={dim} className="border-t">
                    <td className="p-4 font-medium capitalize">{dim}</td>
                    {products.map((product) => (
                      <td key={product._id} className="p-4">
                        {product.dimensions?.[dim] ? `${product.dimensions[dim]} ${dim === 'weight' ? 'KG' : 'cm'}` : '-'}
                      </td>
                    ))}
                    <td></td>
                  </tr>
                ))}
                <tr>
                  <td colSpan={products.length + 2} className="p-4">
                    <h3 className="text-xl font-bold">Warranty</h3>
                  </td>
                </tr>
                <tr className="border-t">
                  <td className="p-4 font-medium">Warranty Summary</td>
                  {products.map(() => (
                    <td key={Math.random()} className="p-4">1 Year Manufacturing Warranty</td>
                  ))}
                  <td></td>
                </tr>
                <tr className="border-t">
                  <td></td>
                  {products.map((product) => (
                    <td key={product._id} className="p-4">
                      <Link
                        to={`/product/${product._id}`}
                        className="bg-primary text-white px-6 py-2 rounded inline-block text-center hover:bg-primary-dark"
                      >
                        Add To Cart
                      </Link>
                    </td>
                  ))}
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductComparison;