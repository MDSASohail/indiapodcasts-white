// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import api from "@utils/api";

// export const fetchFounder = createAsyncThunk(
//   "founder/fetch",
//   async (_, { rejectWithValue }) => {
//     try {
//       const res = await api.get("/founder");
//       return res.data.data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || "Failed to fetch founder");
//     }
//   }
// );

// const founderSlice = createSlice({
//   name: "founder",
//   initialState: {
//     data: null,
//     loading: false,
//     error: null,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchFounder.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(fetchFounder.fulfilled, (state, action) => {
//         state.loading = false;
//         state.data = action.payload;
//       })
//       .addCase(fetchFounder.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export default founderSlice.reducer;


import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@utils/api";
import { fallbackFounder } from "@data/team";

// Fallback founder data
// const fallbackFounder = {
//   name: "Anku Goyal",
//   title: "Financial Journalist & Founder, IndiaPodcasts",
//   bio: "Anku Goyal is a Financial Journalist who founded IndiaPodcasts in 2020 with a single vision - to give every voice a platform. With a background in financial journalism and a passion for authentic storytelling, she has built India's premier independent podcast network from the ground up.",
//   photo: "https://pbs.twimg.com/profile_images/1384203862198743053/a1lkOOjj.jpg",
//   email: "contact@indiapodcasts.in",
//   linkedin: "https://linkedin.com",
//   twitter: "https://twitter.com/indiapodcasts",
//   instagram: "https://instagram.com/indiapodcasts",
//   youtube: "https://www.youtube.com/@IndiaPodcasts",
//   milestones: [
//     { _id: "1", year: "2020", title: "Founded IndiaPodcasts", description: "Launched IndiaPodcasts as a National Audio-Video Podcast Channel.", color: "#F5C518" },
//     { _id: "2", year: "2021", title: "First 50 Episodes", description: "Crossed the 50-episode milestone with diverse guests.", color: "#10B981" },
//     { _id: "3", year: "2022", title: "Featured on Moneycontrol & Brut.", description: "Featured on two of India's most respected media platforms.", color: "#8B5CF6" },
//     { _id: "4", year: "2023", title: "Crossed 50,000 Listeners", description: "The community grew to over 50,000 active listeners.", color: "#EF4444" },
//     { _id: "5", year: "2024", title: "Multi-Platform Expansion", description: "Expanded to 6 major podcast platforms.", color: "#F5C518" },
//   ],
//   pressFeatures: [
//     { _id: "1", outlet: "Moneycontrol", logo: "moneycontrol", quote: "IndiaPodcasts is pioneering independent podcast journalism in India.", url: "https://www.moneycontrol.com", year: "2022", bgClass: "bg-white", textClass: "text-black" },
//     { _id: "2", outlet: "Brut. India", logo: "Brut.", quote: "Anku Goyal is giving a platform to voices that rarely get heard.", url: "https://www.brut.media/in", year: "2022", bgClass: "bg-black border border-white/20", textClass: "text-white" },
//   ],
//   quickFacts: [
//     { label: "Role", value: "Financial Journalist" },
//     { label: "Founded", value: "2020" },
//     { label: "Episodes", value: "100+" },
//     { label: "Listeners", value: "50,000+" },
//     { label: "Platforms", value: "6 Platforms" },
//   ],
// };

export const fetchFounder = createAsyncThunk(
  "founder/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/founder");
      return res.data.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch founder"
      );
    }
  }
);

const founderSlice = createSlice({
  name: "founder",
  initialState: {
    data: fallbackFounder,
    loading: false,
    error: null,
    usingFallback: true,
    saving: false,
    saveError: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFounder.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchFounder.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) {
          state.data = action.payload;
          state.usingFallback = false;
        }
      })
      .addCase(fetchFounder.rejected, (state) => {
        state.loading = false;
        state.usingFallback = true;
      })
      .addCase(adminUpdateFounder.pending, (state) => {
        state.saving = true
        state.saveError = null
      })
      .addCase(adminUpdateFounder.fulfilled, (state, action) => {
        state.saving = false
        state.data = action.payload
        state.usingFallback = false
      })
      .addCase(adminUpdateFounder.rejected, (state, action) => {
        state.saving = false
        state.saveError = action.payload
      })
      .addCase(adminAddMilestone.fulfilled, (state, action) => {
        state.data = action.payload
      })
      .addCase(adminDeleteMilestone.fulfilled, (state, action) => {
        state.data = action.payload
      });
  },
});

export default founderSlice.reducer;


// ─── ADD BELOW EXISTING THUNKS ────────────────────────────────────────────────

export const adminUpdateFounder = createAsyncThunk(
  'founder/adminUpdate',
  async (data, { rejectWithValue }) => {
    try {
      const res = await api.put('/founder', data)
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update founder')
    }
  }
)

export const adminAddMilestone = createAsyncThunk(
  'founder/adminAddMilestone',
  async (data, { rejectWithValue }) => {
    try {
      const res = await api.post('/founder/milestones', data)
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to add milestone')
    }
  }
)

export const adminDeleteMilestone = createAsyncThunk(
  'founder/adminDeleteMilestone',
  async (milestoneId, { rejectWithValue }) => {
    try {
      const res = await api.delete(`/founder/milestones/${milestoneId}`)
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete milestone')
    }
  }
)