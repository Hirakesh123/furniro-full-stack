// client/src/redux/slices/orderSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Create a dedicated axios instance for orders
const orderApi = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add auth interceptor
orderApi.interceptors.request.use(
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

// Initial state
const initialState = {
  orders: [],
  currentOrder: null,
  loading: false,
  error: null
};

// ✅ Create new order
export const createOrder = createAsyncThunk(
  'orders/createOrder',
  async (orderData, { rejectWithValue }) => {
    try {
      console.log('📦 Creating order:', orderData);
      const { data } = await orderApi.post('/orders', orderData);
      console.log('✅ Order created:', data);
      
      // ✅ Handle both response formats
      return data.order || data;
    } catch (error) {
      console.error('❌ Order creation error:', error.response?.data);
      return rejectWithValue(error.response?.data?.message || 'Failed to create order');
    }
  }
);

// ✅ Get logged in user's orders
export const getMyOrders = createAsyncThunk(
  'orders/getMyOrders',
  async (_, { rejectWithValue }) => {
    try {
      console.log('📋 Fetching my orders...');
      const { data } = await orderApi.get('/orders/myorders');
      console.log('✅ Orders fetched:', data.length);
      return data;
    } catch (error) {
      console.error('❌ Error fetching orders:', error.response?.data);
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch orders');
    }
  }
);

// ✅ Get order by ID
export const getOrderById = createAsyncThunk(
  'orders/getOrderById',
  async (id, { rejectWithValue }) => {
    try {
      console.log('🔍 Fetching order:', id);
      const { data } = await orderApi.get(`/orders/${id}`);
      console.log('✅ Order fetched');
      return data;
    } catch (error) {
      console.error('❌ Error fetching order:', error.response?.data);
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch order');
    }
  }
);

// ✅ Update order to paid
export const updateOrderToPaid = createAsyncThunk(
  'orders/updateOrderToPaid',
  async ({ id, paymentResult }, { rejectWithValue }) => {
    try {
      console.log('💰 Updating order to paid:', id);
      const { data } = await orderApi.put(`/orders/${id}/pay`, paymentResult);
      console.log('✅ Order paid');
      return data;
    } catch (error) {
      console.error('❌ Error updating order:', error.response?.data);
      return rejectWithValue(error.response?.data?.message || 'Failed to update order');
    }
  }
);

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    clearOrderError: (state) => {
      state.error = null;
    },
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },
    clearOrders: (state) => {
      state.orders = [];
      state.currentOrder = null;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Create Order
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.currentOrder = action.payload;
        state.orders.unshift(action.payload);
        state.error = null;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Get My Orders
      .addCase(getMyOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMyOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
        state.error = null;
      })
      .addCase(getMyOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Get Order By ID
      .addCase(getOrderById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getOrderById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentOrder = action.payload;
        state.error = null;
      })
      .addCase(getOrderById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.currentOrder = null;
      })
      
      // Update Order to Paid
      .addCase(updateOrderToPaid.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateOrderToPaid.fulfilled, (state, action) => {
        state.loading = false;
        state.currentOrder = action.payload;
        // Update the order in the orders list
        const index = state.orders.findIndex(o => o._id === action.payload._id);
        if (index !== -1) {
          state.orders[index] = action.payload;
        }
        state.error = null;
      })
      .addCase(updateOrderToPaid.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { clearOrderError, clearCurrentOrder, clearOrders } = orderSlice.actions;
export default orderSlice.reducer;