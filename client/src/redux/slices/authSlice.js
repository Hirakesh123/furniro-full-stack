import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Create a dedicated axios instance for auth
const authApi = axios.create({
  baseURL: '/api',  // ✅ Base URL includes /api
  headers: {
    'Content-Type': 'application/json'
  }
});

// ✅ API_URL without /api since baseURL already has it
const API_URL = '/users';

// Get user info from localStorage
const userInfo = localStorage.getItem('userInfo')
  ? JSON.parse(localStorage.getItem('userInfo'))
  : null;

const initialState = {
  userInfo,
  loading: false,
  error: null,
  isAuthenticated: !!userInfo // ✅ Track authentication status
};

// ✅ Request interceptor for auth API (adds token if available)
authApi.interceptors.request.use(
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

// ✅ Response interceptor for auth API
authApi.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401 Unauthorized
    if (error.response?.status === 401) {
      localStorage.removeItem('userInfo');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      console.log('🔐 Logging in:', email);
      const { data } = await authApi.post(`${API_URL}/login`, { email, password });
      
      // Save to localStorage
      localStorage.setItem('userInfo', JSON.stringify(data));
      console.log('✅ Login successful:', data.name);
      
      return data;
    } catch (error) {
      console.error('❌ Login error:', error.response?.status, error.response?.data);
      return rejectWithValue(error.response?.data?.message || 'Login failed');
    }
  }
);

export const register = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      console.log('📝 Registering user:', userData.email);
      const { data } = await authApi.post(`${API_URL}/register`, userData);
      
      // Save to localStorage
      localStorage.setItem('userInfo', JSON.stringify(data));
      console.log('✅ Registration successful:', data.name);
      
      return data;
    } catch (error) {
      console.error('❌ Registration error:', error.response?.status, error.response?.data);
      return rejectWithValue(error.response?.data?.message || 'Registration failed');
    }
  }
);

export const getProfile = createAsyncThunk(
  'auth/getProfile',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { userInfo } = getState().auth;
      if (!userInfo?.token) {
        return rejectWithValue('No token found');
      }

      console.log('👤 Fetching user profile...');
      const { data } = await authApi.get(`${API_URL}/profile`);
      console.log('✅ Profile fetched:', data.name);
      
      return data;
    } catch (error) {
      console.error('❌ Profile error:', error.response?.status, error.response?.data);
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch profile');
    }
  }
);

export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (profileData, { getState, rejectWithValue }) => {
    try {
      const { userInfo } = getState().auth;
      if (!userInfo?.token) {
        return rejectWithValue('No token found');
      }

      console.log('✏️ Updating user profile...');
      const { data } = await authApi.put(`${API_URL}/profile`, profileData);
      
      // Update localStorage with new data
      const updatedUserInfo = { ...userInfo, ...data };
      localStorage.setItem('userInfo', JSON.stringify(updatedUserInfo));
      console.log('✅ Profile updated');
      
      return updatedUserInfo;
    } catch (error) {
      console.error('❌ Profile update error:', error.response?.status, error.response?.data);
      return rejectWithValue(error.response?.data?.message || 'Failed to update profile');
    }
  }
);

export const changePassword = createAsyncThunk(
  'auth/changePassword',
  async ({ currentPassword, newPassword }, { getState, rejectWithValue }) => {
    try {
      const { userInfo } = getState().auth;
      if (!userInfo?.token) {
        return rejectWithValue('No token found');
      }

      console.log('🔑 Changing password...');
      const { data } = await authApi.put(`${API_URL}/change-password`, {
        currentPassword,
        newPassword
      });
      console.log('✅ Password changed');
      
      return data;
    } catch (error) {
      console.error('❌ Password change error:', error.response?.status, error.response?.data);
      return rejectWithValue(error.response?.data?.message || 'Failed to change password');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.userInfo = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem('userInfo');
      console.log('👋 Logged out');
    },
    clearError: (state) => {
      state.error = null;
    },
    setUserInfo: (state, action) => {
      state.userInfo = action.payload;
      state.isAuthenticated = !!action.payload;
      if (action.payload) {
        localStorage.setItem('userInfo', JSON.stringify(action.payload));
      }
    },
    updateUserInfo: (state, action) => {
      if (state.userInfo) {
        state.userInfo = { ...state.userInfo, ...action.payload };
        localStorage.setItem('userInfo', JSON.stringify(state.userInfo));
      }
    }
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.userInfo = action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
      })
      
      // Register
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.userInfo = action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
      })
      
      // Get Profile
      .addCase(getProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProfile.fulfilled, (state, action) => {
        state.loading = false;
        if (state.userInfo) {
          state.userInfo = { ...state.userInfo, ...action.payload };
        }
        state.error = null;
      })
      .addCase(getProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Update Profile
      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.userInfo = action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Change Password
      .addCase(changePassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { 
  logout, 
  clearError, 
  setUserInfo, 
  updateUserInfo 
} = authSlice.actions;

export default authSlice.reducer;