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
  address: "New Delhi, India",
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
      });
  },
});

export default settingsSlice.reducer;