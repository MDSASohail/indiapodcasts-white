// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import api from "@utils/api";

// export const fetchSettings = createAsyncThunk(
//   "settings/fetch",
//   async (_, { rejectWithValue }) => {
//     try {
//       const res = await api.get("/settings");
//       return res.data.data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || "Failed to fetch settings");
//     }
//   }
// );

// const settingsSlice = createSlice({
//   name: "settings",
//   initialState: {
//     data: null,
//     loading: false,
//     error: null,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchSettings.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(fetchSettings.fulfilled, (state, action) => {
//         state.loading = false;
//         state.data = action.payload;
//       })
//       .addCase(fetchSettings.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export default settingsSlice.reducer;


import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@utils/api";
import {
  SOCIAL_LINKS,
  LISTEN_ON,
  SITE_NAME,
  SITE_DESCRIPTION,
  WHATSAPP_NUMBER,
} from "@utils/constants";

// Fallback settings from constants
const fallbackSettings = {
  siteName: SITE_NAME,
  siteDescription: SITE_DESCRIPTION,
  contactEmail: "contact@indiapodcasts.in",
  whatsappNumber: WHATSAPP_NUMBER,
  address: "Kolkata, India",
  socialLinks: SOCIAL_LINKS,
  listenOn: LISTEN_ON,
  heroVideoId: "t0xEXXIbIZ0",
};

export const fetchSettings = createAsyncThunk(
  "settings/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/settings");
      return res.data.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch settings"
      );
    }
  }
);

const settingsSlice = createSlice({
  name: "settings",
  initialState: {
    data: fallbackSettings,
    loading: false,
    error: null,
    usingFallback: true,
    saving: false,
    saveError: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSettings.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSettings.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) {
          state.data = action.payload;
          state.usingFallback = false;
        }
      })
      .addCase(fetchSettings.rejected, (state) => {
        state.loading = false;
        // Keep fallback settings
        state.usingFallback = true;
      })
      .addCase(adminUpdateSettings.pending, (state) => {
        state.saving = true
        state.saveError = null
      })
      .addCase(adminUpdateSettings.fulfilled, (state, action) => {
        state.saving = false
        state.data = action.payload
        state.usingFallback = false
      })
      .addCase(adminUpdateSettings.rejected, (state, action) => {
        state.saving = false
        state.saveError = action.payload
      })
      .addCase(adminFetchSettings.fulfilled, (state, action) => {
        if (action.payload) {
          state.data = action.payload
          state.usingFallback = false
        }
      });
  },
});

export default settingsSlice.reducer;


// ─── ADD BELOW EXISTING fetchSettings ────────────────────────────────────────

export const adminUpdateSettings = createAsyncThunk(
  'settings/adminUpdate',
  async (data, { rejectWithValue }) => {
    try {
      const res = await api.put('/settings', data)
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update settings')
    }
  }
)

export const adminFetchSettings = createAsyncThunk(
  'settings/adminFetch',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get('/settings')
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch settings')
    }
  }
)