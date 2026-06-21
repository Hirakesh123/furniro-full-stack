import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Create a dedicated axios instance for cart
const cartApi = axios.create({
  baseURL: '/api',  // ✅ Base URL includes /api
  headers: {
    'Content-Type': 'application/json'
  }
});

// ✅ API_URL without /api since baseURL already has it
const API_URL = '/cart';

const initialState = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
  loading: false,
  error: null,
  sidebarOpen: false
};

// Add request interceptor to cartApi for auth token
cartApi.interceptors.request.use(
  (config) => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      try {
        const parsed = JSON.parse(userInfo);
        if (parsed.token) {
          config.headers.Authorization = `Bearer ${parsed.token}`;
        }
      } catch (e) {
        console.error('Error parsing userInfo:', e);
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for better error handling
cartApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('userInfo');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const getCart = createAsyncThunk(
  'cart/getCart',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { userInfo } = getState().auth;
      if (!userInfo) {
        return { items: [], totalItems: 0, totalPrice: 0 };
      }
      
      console.log('🛒 Fetching cart...');
      const { data } = await cartApi.get(API_URL);
      console.log('✅ Cart fetched:', data.items?.length || 0, 'items');
      return data;
    } catch (error) {
      console.error('❌ Error fetching cart:', error.response?.status, error.response?.data);
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const addToCart = createAsyncThunk(
  'cart/addToCart',
  async ({ productId, quantity = 1, size, color }, { getState, rejectWithValue }) => {
    try {
      const { userInfo } = getState().auth;
      if (!userInfo) {
        return rejectWithValue('Please login to add items to cart');
      }

      console.log('🛒 Adding to cart:', { productId, quantity, size, color });
      const { data } = await cartApi.post(API_URL, { productId, quantity, size, color });
      console.log('✅ Item added to cart:', data.items?.length || 0, 'items total');
      return data;
    } catch (error) {
      console.error('❌ Error adding to cart:', error.response?.status, error.response?.data);
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const updateCartItem = createAsyncThunk(
  'cart/updateCartItem',
  async ({ itemId, quantity }, { getState, rejectWithValue }) => {
    try {
      const { userInfo } = getState().auth;
      if (!userInfo) {
        return rejectWithValue('Please login to update cart');
      }

      console.log('🔄 Updating cart item:', { itemId, quantity });
      const { data } = await cartApi.put(`${API_URL}/${itemId}`, { quantity });
      console.log('✅ Cart item updated');
      return data;
    } catch (error) {
      console.error('❌ Error updating cart:', error.response?.status, error.response?.data);
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const removeFromCart = createAsyncThunk(
  'cart/removeFromCart',
  async (itemId, { getState, rejectWithValue }) => {
    try {
      const { userInfo } = getState().auth;
      if (!userInfo) {
        return rejectWithValue('Please login to remove items from cart');
      }

      console.log('🗑️ Removing from cart:', itemId);
      const { data } = await cartApi.delete(`${API_URL}/${itemId}`);
      console.log('✅ Item removed from cart');
      return data;
    } catch (error) {
      console.error('❌ Error removing from cart:', error.response?.status, error.response?.data);
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const clearCartItems = createAsyncThunk(
  'cart/clearCartItems',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { userInfo } = getState().auth;
      if (!userInfo) {
        return rejectWithValue('Please login to clear cart');
      }

      console.log('🗑️ Clearing cart...');
      const { data } = await cartApi.delete(API_URL);
      console.log('✅ Cart cleared');
      return data;
    } catch (error) {
      console.error('❌ Error clearing cart:', error.response?.status, error.response?.data);
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    closeSidebar: (state) => {
      state.sidebarOpen = false;
    },
    openSidebar: (state) => {
      state.sidebarOpen = true;
    },
    clearCart: (state) => {
      state.items = [];
      state.totalItems = 0;
      state.totalPrice = 0;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Get Cart
      .addCase(getCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items || [];
        state.totalItems = action.payload.totalItems || 0;
        state.totalPrice = action.payload.totalPrice || 0;
        state.error = null;
      })
      .addCase(getCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Add to Cart
      .addCase(addToCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items || [];
        state.totalItems = action.payload.totalItems || 0;
        state.totalPrice = action.payload.totalPrice || 0;
        state.sidebarOpen = true; // Open sidebar when item is added
        state.error = null;
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Update Cart Item
      .addCase(updateCartItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items || [];
        state.totalItems = action.payload.totalItems || 0;
        state.totalPrice = action.payload.totalPrice || 0;
        state.error = null;
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Remove from Cart
      .addCase(removeFromCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items || [];
        state.totalItems = action.payload.totalItems || 0;
        state.totalPrice = action.payload.totalPrice || 0;
        state.error = null;
      })
      .addCase(removeFromCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Clear Cart
      .addCase(clearCartItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(clearCartItems.fulfilled, (state) => {
        state.loading = false;
        state.items = [];
        state.totalItems = 0;
        state.totalPrice = 0;
        state.error = null;
      })
      .addCase(clearCartItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { 
  toggleSidebar, 
  closeSidebar, 
  openSidebar, 
  clearCart, 
  clearError 
} = cartSlice.actions;

export default cartSlice.reducer;