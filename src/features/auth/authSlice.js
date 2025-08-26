import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import client from "../../api/client";

const savedUser = localStorage.getItem("user");
const savedToken = localStorage.getItem("token");

export const login = createAsyncThunk("auth/login", async (payload, thunkAPI) => {
  try {
    const res = await client.post("/login", payload);
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data?.message || "Login failed.");
  }
});

export const signup = createAsyncThunk("auth/signup", async (payload, thunkAPI) => {
  try {
    const res = await client.post("/signup", payload);
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data?.message || "Signup failed.");
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: savedUser ? JSON.parse(savedUser) : null,
    token: savedToken || null,
    loading: false,
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    },
    hydrateFromStorage(state) {
      const u = localStorage.getItem("user");
      const t = localStorage.getItem("token");
      state.user = u ? JSON.parse(u) : null;
      state.token = t || null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        const { token, user } = action.payload || {};
        state.token = token || null;
        state.user = user || null;
        if (token) localStorage.setItem("token", token);
        if (user) localStorage.setItem("user", JSON.stringify(user));
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false; state.error = action.payload || "Login failed.";
      })
      .addCase(signup.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(signup.fulfilled, (state) => {
        state.loading = false; state.error = null;
        // Signup success: keep UX same as before (navigate to login in component)
      })
      .addCase(signup.rejected, (state, action) => {
        state.loading = false; state.error = action.payload || "Signup failed.";
      });
  },
});

export const { logout, hydrateFromStorage } = authSlice.actions;
export default authSlice.reducer;
