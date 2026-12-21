import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  authApi,
  LoginPayload,
  RegisterStartPayload,
  CompleteProfilePayload,
  User,
} from "@/api/auth.api";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  verificationToken: string | null; // Used between register/OTP and complete-profile
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  verificationToken: null,
};

export const loginUser = createAsyncThunk(
  "auth/login",
  async (payload: LoginPayload, { rejectWithValue }) => {
    try {
      const data = await authApi.login(payload);
      if (data.accessToken && typeof window !== "undefined") {
        sessionStorage.setItem("accessToken", data.accessToken);
      }
      return data.user as User;
    } catch (err: unknown) {
      return rejectWithValue(
        err instanceof Error ? err.message : "Login failed"
      );
    }
  }
);

export const registerStart = createAsyncThunk(
  "auth/registerStart",
  async (payload: RegisterStartPayload, { rejectWithValue }) => {
    try {
      return await authApi.registerStart(payload);
    } catch (err: unknown) {
      return rejectWithValue(
        err instanceof Error ? err.message : "Registration failed"
      );
    }
  }
);

export const completeProfile = createAsyncThunk(
  "auth/completeProfile",
  async (payload: CompleteProfilePayload, { rejectWithValue }) => {
    try {
      return await authApi.completeProfile(payload);
    } catch (err: unknown) {
      return rejectWithValue(
        err instanceof Error ? err.message : "Profile setup failed"
      );
    }
  }
);

export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await authApi.logout();
      if (typeof window !== "undefined") {
        sessionStorage.removeItem("accessToken");
      }
      return true;
    } catch (err: unknown) {
      return rejectWithValue(
        err instanceof Error ? err.message : "Logout failed"
      );
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setVerificationToken: (state, action) => {
      state.verificationToken = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.error = action.payload as string;
      })
      // Register Start
      .addCase(registerStart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerStart.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(registerStart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.loading = false;
        state.error = null;
      });
  },
});

export const { clearError, setVerificationToken } = authSlice.actions;
export default authSlice.reducer;