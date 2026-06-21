import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, SlidersHorizontal } from 'lucide-react';
import { getProducts } from '../redux/slices/productSlice';
import ProductCard from '../components/ProductCard';
import Breadcrumb from '../components/Breadcrumb';

const ShopPage = () => {
  const dispatch = useDispatch();
  const { products, loading, pages, page, total } = useSelector((state) => state.products);
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState('grid');
  const [showFilter, setShowFilter] = useState(false);

  const currentPage = Number(searchParams.get('page')) || 1;
  const sortBy = searchParams.get('sortBy') || 'default';
  const limit = Number(searchParams.get('limit')) || 16;

  useEffect(() => {
    const params = {
      page: currentPage,
      limit,
      sortBy: sortBy !== 'default' ? sortBy : undefined
    };
    dispatch(getProducts(params));
  }, [dispatch, currentPage, sortBy, limit]);

  const handlePageChange = (newPage) => {
    searchParams.set('page', newPage);
    setSearchParams(searchParams);
  };

  const handleSortChange = (e) => {
    searchParams.set('sortBy', e.target.value);
    setSearchParams(searchParams);
  };

  const handleLimitChange = (e) => {
    searchParams.set('limit', e.target.value);
    setSearchParams(searchParams);
  };

  return (
    <div>
      {/* Hero Banner */}
      <div className="relative h-64 bg-gray-light">
        <img
          src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1400"
          alt="Shop"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="text-4xl font-bold mb-2">Shop</h1>
          <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Shop' }]} />
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-secondary-light py-4">
        <div className="container-custom flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFilter(!showFilter)}
              className="flex items-center gap-2 hover:text-primary"
            >
              <SlidersHorizontal size={20} /> Filter
            </button>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'text-primary' : ''}`}
              >
                <LayoutGrid size={20} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'text-primary' : ''}`}
              >
                <List size={20} />
              </button>
            </div>
            <span className="text-sm text-gray-dark">
              Showing {products.length > 0 ? (currentPage - 1) * limit + 1 : 0}-
              {Math.min(currentPage * limit, total)} of {total} results
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm">Show</span>
              <select
                value={limit}
                onChange={handleLimitChange}
                className="border rounded px-2 py-1 text-sm"
              >
                <option value={16}>16</option>
                <option value={32}>32</option>
                <option value={48}>48</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm">Short by</span>
              <select
                value={sortBy}
                onChange={handleSortChange}
                className="border rounded px-2 py-1 text-sm"
              >
                <option value="default">Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Products */}
      <section className="section-padding">
        <div className="container-custom">
          {loading ? (
            <div className="text-center py-20">Loading...</div>
          ) : (
            <>
              <div className={`grid gap-6 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                  : 'grid-cols-1'
              }`}>
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {pages > 1 && (
                <div className="flex justify-center gap-2 mt-12">
                  {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => handlePageChange(p)}
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        p === currentPage
                          ? 'bg-primary text-white'
                          : 'bg-secondary-light hover:bg-primary hover:text-white'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                  {currentPage < pages && (
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      className="px-4 h-10 rounded-lg bg-secondary-light hover:bg-primary hover:text-white"
                    >
                      Next
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default ShopPage;