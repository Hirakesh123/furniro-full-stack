import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Create a separate axios instance for public routes (no interceptors)
const publicApi = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

const API_URL = '/products';

const initialState = {
  products: [],
  featured: [],
  newArrivals: [],
  product: null,
  related: [],
  loading: false,
  error: null,
  pages: 0,
  page: 1,
  total: 0,
  searchQuery: '', // ✅ Track search query
  filters: {}      // ✅ Track filters
};

// ✅ Get products with search and filters
export const getProducts = createAsyncThunk(
  'products/getProducts',
  async (params = {}, { rejectWithValue }) => {
    try {
      console.log('🔍 Fetching products with params:', params);
      
      // Build query parameters
      const queryParams = new URLSearchParams();
      
      // Add all params to query string
      Object.keys(params).forEach(key => {
        if (params[key] !== undefined && params[key] !== null && params[key] !== '') {
          queryParams.append(key, params[key]);
        }
      });
      
      const url = `${API_URL}?${queryParams.toString()}`;
      console.log('📡 Request URL:', url);
      
      const { data } = await publicApi.get(url);
      console.log('✅ Products fetched:', data.products?.length || 0, 'items');
      
      return data;
    } catch (error) {
      console.error('❌ Error fetching products:', error.response?.status, error.response?.data);
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const getProductById = createAsyncThunk(
  'products/getProductById',
  async (id, { rejectWithValue }) => {
    try {
      console.log('🔍 Fetching product by ID:', id);
      const { data } = await publicApi.get(`${API_URL}/${id}`);
      console.log('✅ Product fetched:', data.name);
      return data;
    } catch (error) {
      console.error('❌ Error fetching product:', error.response?.status, error.response?.data);
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const getFeaturedProducts = createAsyncThunk(
  'products/getFeatured',
  async (limit = 8, { rejectWithValue }) => {
    try {
      console.log('⭐ Fetching featured products, limit:', limit);
      const { data } = await publicApi.get(`${API_URL}/featured?limit=${limit}`);
      console.log('✅ Featured products fetched:', data.length || 0, 'items');
      return data;
    } catch (error) {
      console.error('❌ Error fetching featured products:', error);
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const getNewProducts = createAsyncThunk(
  'products/getNew',
  async (limit = 8, { rejectWithValue }) => {
    try {
      console.log('🆕 Fetching new products, limit:', limit);
      const { data } = await publicApi.get(`${API_URL}/new?limit=${limit}`);
      console.log('✅ New products fetched:', data.length || 0, 'items');
      return data;
    } catch (error) {
      console.error('❌ Error fetching new products:', error);
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const getRelatedProducts = createAsyncThunk(
  'products/getRelated',
  async (id, { rejectWithValue }) => {
    try {
      console.log('🔗 Fetching related products for:', id);
      const { data } = await publicApi.get(`${API_URL}/${id}/related`);
      console.log('✅ Related products fetched:', data.length || 0, 'items');
      return data;
    } catch (error) {
      console.error('❌ Error fetching related products:', error);
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// ✅ Search products specifically
export const searchProducts = createAsyncThunk(
  'products/searchProducts',
  async (searchTerm, { rejectWithValue }) => {
    try {
      console.log('🔍 Searching for:', searchTerm);
      const { data } = await publicApi.get(`${API_URL}?search=${encodeURIComponent(searchTerm)}`);
      console.log('✅ Search results:', data.products?.length || 0, 'items');
      return data;
    } catch (error) {
      console.error('❌ Error searching products:', error);
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearProduct: (state) => {
      state.product = null;
    },
    clearProducts: (state) => {
      state.products = [];
      state.total = 0;
      state.pages = 0;
    },
    clearError: (state) => {
      state.error = null;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = {};
      state.searchQuery = '';
    }
  },
  extraReducers: (builder) => {
    builder
      // Get Products
      .addCase(getProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.products || [];
        state.pages = action.payload.pages || 0;
        state.page = action.payload.page || 1;
        state.total = action.payload.total || 0;
        state.error = null;
      })
      .addCase(getProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch products';
        state.products = [];
      })
      
      // Get Product By ID
      .addCase(getProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload;
        state.error = null;
      })
      .addCase(getProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch product';
        state.product = null;
      })
      
      // Get Featured Products
      .addCase(getFeaturedProducts.pending, (state) => {
        state.error = null;
      })
      .addCase(getFeaturedProducts.fulfilled, (state, action) => {
        state.featured = action.payload || [];
        state.error = null;
      })
      .addCase(getFeaturedProducts.rejected, (state, action) => {
        state.featured = [];
        state.error = action.payload || 'Failed to fetch featured products';
      })
      
      // Get New Products
      .addCase(getNewProducts.pending, (state) => {
        state.error = null;
      })
      .addCase(getNewProducts.fulfilled, (state, action) => {
        state.newArrivals = action.payload || [];
        state.error = null;
      })
      .addCase(getNewProducts.rejected, (state, action) => {
        state.newArrivals = [];
        state.error = action.payload || 'Failed to fetch new products';
      })
      
      // Get Related Products
      .addCase(getRelatedProducts.pending, (state) => {
        state.error = null;
      })
      .addCase(getRelatedProducts.fulfilled, (state, action) => {
        state.related = action.payload || [];
        state.error = null;
      })
      .addCase(getRelatedProducts.rejected, (state, action) => {
        state.related = [];
        state.error = action.payload || 'Failed to fetch related products';
      })
      
      // Search Products
      .addCase(searchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.products || [];
        state.pages = action.payload.pages || 0;
        state.page = action.payload.page || 1;
        state.total = action.payload.total || 0;
        state.searchQuery = action.meta.arg; // Store the search query
        state.error = null;
      })
      .addCase(searchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Search failed';
        state.products = [];
      });
  }
});

export const { 
  clearProduct, 
  clearProducts, 
  clearError, 
  setSearchQuery, 
  setFilters, 
  clearFilters 
} = productSlice.actions;

export default productSlice.reducer;