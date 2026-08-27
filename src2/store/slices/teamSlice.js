// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import api from "@utils/api";

// export const fetchTeam = createAsyncThunk(
//   "team/fetchAll",
//   async (_, { rejectWithValue }) => {
//     try {
//       const res = await api.get("/team");
//       return res.data.data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || "Failed to fetch team");
//     }
//   }
// );

// const teamSlice = createSlice({
//   name: "team",
//   initialState: {
//     all: [],
//     loading: false,
//     error: null,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchTeam.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(fetchTeam.fulfilled, (state, action) => {
//         state.loading = false;
//         state.all = action.payload;
//       })
//       .addCase(fetchTeam.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export default teamSlice.reducer;


import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@utils/api";
import { team as fallbackData } from "@data/team";

export const fetchTeam = createAsyncThunk(
  "team/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/team");
      return res.data.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch team"
      );
    }
  }
);

const teamSlice = createSlice({
  name: "team",
  initialState: {
    all: fallbackData,
    loading: false,
    error: null,
    usingFallback: true,
    adminAll: [],
    adminLoading: false,
    adminError: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTeam.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTeam.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload && action.payload.length > 0) {
          state.all = action.payload;
          state.usingFallback = false;
        }
      })
      .addCase(fetchTeam.rejected, (state) => {
        state.loading = false;
        state.usingFallback = true;
      })
      .addCase(adminFetchAllTeam.pending, (state) => {
        state.adminLoading = true
        state.adminError = null
      })
      .addCase(adminFetchAllTeam.fulfilled, (state, action) => {
        state.adminLoading = false
        state.adminAll = action.payload || []
      })
      .addCase(adminFetchAllTeam.rejected, (state, action) => {
        state.adminLoading = false
        state.adminError = action.payload
      })
      .addCase(adminCreateTeamMember.fulfilled, (state, action) => {
        state.adminAll.push(action.payload)
        state.adminAll.sort((a, b) => a.order - b.order)
      })
      .addCase(adminUpdateTeamMember.fulfilled, (state, action) => {
        const idx = state.adminAll.findIndex(m => m._id === action.payload._id)
        if (idx !== -1) state.adminAll[idx] = action.payload
        state.adminAll.sort((a, b) => a.order - b.order)
      })
      .addCase(adminDeleteTeamMember.fulfilled, (state, action) => {
        state.adminAll = state.adminAll.filter(m => m._id !== action.payload)
      })
      .addCase(fetchAllTeamForDropdown.fulfilled, (state, action) => {
        if (state.adminAll.length === 0) {
          state.adminAll = action.payload
        }
      });
  },
});

export default teamSlice.reducer;


// ─── ADD BELOW EXISTING THUNKS ────────────────────────────────────────────────

export const adminFetchAllTeam = createAsyncThunk(
  'team/adminFetchAll',
  async (_, { rejectWithValue }) => {
    try {
      // Pass all=true to get inactive members too
      const res = await api.get('/team?all=true')
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch team')
    }
  }
)

export const adminCreateTeamMember = createAsyncThunk(
  'team/adminCreate',
  async (data, { rejectWithValue }) => {
    try {
      const res = await api.post('/team', data)
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to create team member')
    }
  }
)

export const adminUpdateTeamMember = createAsyncThunk(
  'team/adminUpdate',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/team/${id}`, data)
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update team member')
    }
  }
)

export const adminDeleteTeamMember = createAsyncThunk(
  'team/adminDelete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/team/${id}`)
      return id
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete team member')
    }
  }
)

export const fetchAllTeamForDropdown = createAsyncThunk(
  'team/fetchForDropdown',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get('/team?all=true')
      return res.data.data || []
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed')
    }
  }
)