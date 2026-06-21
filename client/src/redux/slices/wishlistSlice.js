import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Create a dedicated axios instance for wishlist
const wishlistApi = axios.create({
  baseURL: '/api',  // ✅ Base URL includes /api
  headers: {
    'Content-Type': 'application/json'
  }
});

// ✅ API_URL without /api since baseURL already has it
const API_URL = '/users/wishlist';

const initialState = {
  items: [],
  loading: false,
  error: null,
  totalItems: 0
};

// ✅ Request interceptor for wishlist API
wishlistApi.interceptors.request.use(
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

// ✅ Get wishlist
export const getWishlist = createAsyncThunk(
  'wishlist/getWishlist',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { userInfo } = getState().auth;
      if (!userInfo) {
        return { wishlist: [], totalItems: 0 };
      }

      console.log('💖 Fetching wishlist...');
      const { data } = await wishlistApi.get(API_URL);
      console.log('✅ Wishlist fetched:', data.wishlist?.length || 0, 'items');
      
      return data;
    } catch (error) {
      console.error('❌ Error fetching wishlist:', error.response?.status, error.response?.data);
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch wishlist');
    }
  }
);

// ✅ Add to wishlist
export const addToWishlist = createAsyncThunk(
  'wishlist/addToWishlist',
  async (productId, { getState, rejectWithValue }) => {
    try {
      const { userInfo } = getState().auth;
      if (!userInfo) {
        return rejectWithValue('Please login to add to wishlist');
      }

      console.log('💖 Adding to wishlist:', productId);
      const { data } = await wishlistApi.post(API_URL, { productId });
      console.log('✅ Added to wishlist:', data.wishlist?.length || 0, 'items');
      
      return data;
    } catch (error) {
      console.error('❌ Error adding to wishlist:', error.response?.status, error.response?.data);
      return rejectWithValue(error.response?.data?.message || 'Failed to add to wishlist');
    }
  }
);

// ✅ Remove from wishlist
export const removeFromWishlist = createAsyncThunk(
  'wishlist/removeFromWishlist',
  async (productId, { getState, rejectWithValue }) => {
    try {
      const { userInfo } = getState().auth;
      if (!userInfo) {
        return rejectWithValue('Please login to remove from wishlist');
      }

      console.log('💔 Removing from wishlist:', productId);
      const { data } = await wishlistApi.delete(`${API_URL}/${productId}`);
      console.log('✅ Removed from wishlist:', data.wishlist?.length || 0, 'items');
      
      return data;
    } catch (error) {
      console.error('❌ Error removing from wishlist:', error.response?.status, error.response?.data);
      return rejectWithValue(error.response?.data?.message || 'Failed to remove from wishlist');
    }
  }
);

// ✅ Toggle wishlist (add if not exists, remove if exists)
export const toggleWishlist = createAsyncThunk(
  'wishlist/toggle',
  async (productId, { getState, rejectWithValue }) => {
    try {
      const { userInfo } = getState().auth;
      if (!userInfo) {
        return rejectWithValue('Please login to toggle wishlist');
      }

      console.log('🔄 Toggling wishlist:', productId);
      const { data } = await wishlistApi.post(`${API_URL}/toggle/${productId}`, {});
      console.log('✅ Wishlist toggled:', data.wishlist?.length || 0, 'items');
      
      return data;
    } catch (error) {
      console.error('❌ Error toggling wishlist:', error.response?.status, error.response?.data);
      return rejectWithValue(error.response?.data?.message || 'Failed to toggle wishlist');
    }
  }
);

// ✅ Check if product is in wishlist
export const checkWishlist = createAsyncThunk(
  'wishlist/check',
  async (productId, { getState, rejectWithValue }) => {
    try {
      const { userInfo } = getState().auth;
      if (!userInfo) {
        return { inWishlist: false };
      }

      console.log('🔍 Checking wishlist:', productId);
      const { data } = await wishlistApi.get(`${API_URL}/check/${productId}`);
      console.log('✅ Wishlist check:', data.inWishlist);
      
      return data;
    } catch (error) {
      console.error('❌ Error checking wishlist:', error.response?.status, error.response?.data);
      return rejectWithValue(error.response?.data?.message || 'Failed to check wishlist');
    }
  }
);

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    setWishlist: (state, action) => {
      state.items = action.payload || [];
      state.totalItems = action.payload?.length || 0;
    },
    clearWishlist: (state) => {
      state.items = [];
      state.totalItems = 0;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    addItem: (state, action) => {
      if (!state.items.find(item => item._id === action.payload._id)) {
        state.items.push(action.payload);
        state.totalItems = state.items.length;
      }
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(item => item._id !== action.payload);
      state.totalItems = state.items.length;
    }
  },
  extraReducers: (builder) => {
    builder
      // Get Wishlist
      .addCase(getWishlist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getWishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.wishlist || [];
        state.totalItems = action.payload.totalItems || 0;
        state.error = null;
      })
      .addCase(getWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.items = [];
        state.totalItems = 0;
      })
      
      // Add to Wishlist
      .addCase(addToWishlist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addToWishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.wishlist || [];
        state.totalItems = action.payload.totalItems || 0;
        state.error = null;
      })
      .addCase(addToWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Remove from Wishlist
      .addCase(removeFromWishlist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeFromWishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.wishlist || [];
        state.totalItems = action.payload.totalItems || 0;
        state.error = null;
      })
      .addCase(removeFromWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Toggle Wishlist
      .addCase(toggleWishlist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(toggleWishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.wishlist || [];
        state.totalItems = action.payload.totalItems || 0;
        state.error = null;
      })
      .addCase(toggleWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Check Wishlist
      .addCase(checkWishlist.pending, (state) => {
        state.error = null;
      })
      .addCase(checkWishlist.fulfilled, (state) => {
        state.error = null;
      })
      .addCase(checkWishlist.rejected, (state, action) => {
        state.error = action.payload;
      });
  }
});

export const { 
  setWishlist, 
  clearWishlist, 
  clearError,
  addItem,
  removeItem
} = wishlistSlice.actions;

export default wishlistSlice.reducer;