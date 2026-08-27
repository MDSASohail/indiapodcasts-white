// // import { createSlice } from "@reduxjs/toolkit";
// // import { guests } from "@data/guests";

// // const initialState = {
// //   all: guests,
// //   filtered: guests,
// //   category: "all",
// //   loading: false,
// //   error: null,
// // };

// // const guestsSlice = createSlice({
// //   name: "guests",
// //   initialState,
// //   reducers: {
// //     setCategory: (state, action) => {
// //       state.category = action.payload;
// //       state.filtered =
// //         action.payload === "all"
// //           ? state.all
// //           : state.all.filter((g) => g.category === action.payload);
// //     },
// //   },
// // });

// // export const { setCategory } = guestsSlice.actions;
// // export default guestsSlice.reducer;


// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import api from "@utils/api";

// export const fetchGuests = createAsyncThunk(
//   "guests/fetchAll",
//   async (params = {}, { rejectWithValue }) => {
//     try {
//       const query = new URLSearchParams(params).toString();
//       const res = await api.get(`/guests?${query}`);
//       return res.data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || "Failed to fetch guests");
//     }
//   }
// );

// const guestsSlice = createSlice({
//   name: "guests",
//   initialState: {
//     all: [],
//     filtered: [],
//     category: "all",
//     pagination: null,
//     loading: false,
//     error: null,
//   },
//   reducers: {
//     setCategory: (state, action) => {
//       state.category = action.payload;
//       state.filtered =
//         action.payload === "all"
//           ? state.all
//           : state.all.filter(
//             (g) =>
//               g.category?.slug === action.payload ||
//               g.category === action.payload
//           );
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchGuests.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchGuests.fulfilled, (state, action) => {
//         state.loading = false;
//         // Only update if API returned data
//         if (action.payload.data && action.payload.data.length > 0) {
//           state.all = action.payload.data;
//           state.filtered = action.payload.data;
//         }
//         state.pagination = action.payload.pagination;
//       })

//       .addCase(fetchGuests.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export const { setCategory } = guestsSlice.actions;
// export default guestsSlice.reducer;


import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@utils/api";
import { guests as fallbackData } from "@data/guests";

export const fetchGuests = createAsyncThunk(
  "guests/fetchAll",
  async (params = {}, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams(params).toString();
      const res = await api.get(`/guests?${query}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch guests"
      );
    }
  }
);

const guestsSlice = createSlice({
  name: "guests",
  initialState: {
    all: fallbackData,
    filtered: fallbackData,
    category: "all",
    pagination: null,
    loading: false,
    error: null,
    usingFallback: true,
    adminAll: [],
    adminTotal: 0,
    adminLoading: false,
    adminError: null,
  },
  reducers: {
    setCategory: (state, action) => {
      state.category = action.payload;
      state.filtered =
        action.payload === "all"
          ? state.all
          : state.all.filter((g) => {
            const slug =
              typeof g.category === "object"
                ? g.category?.slug
                : g.category;
            return slug === action.payload;
          });
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGuests.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGuests.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.data && action.payload.data.length > 0) {
          state.all = action.payload.data;
          state.filtered = action.payload.data;
          state.pagination = action.payload.pagination;
          state.usingFallback = false;
        }
      })
      .addCase(fetchGuests.rejected, (state) => {
        state.loading = false;
        state.usingFallback = true;
      })
      .addCase(adminFetchAllGuests.pending, (state) => {
        state.adminLoading = true
        state.adminError = null
      })
      .addCase(adminFetchAllGuests.fulfilled, (state, action) => {
        state.adminLoading = false
        state.adminAll = action.payload.data || []
        state.adminTotal = action.payload.pagination?.total || 0
      })
      .addCase(adminFetchAllGuests.rejected, (state, action) => {
        state.adminLoading = false
        state.adminError = action.payload
      })
      .addCase(adminCreateGuest.fulfilled, (state, action) => {
        state.adminAll.unshift(action.payload)
        state.adminTotal += 1
      })
      .addCase(adminUpdateGuest.fulfilled, (state, action) => {
        const idx = state.adminAll.findIndex(g => g._id === action.payload._id)
        if (idx !== -1) state.adminAll[idx] = action.payload
      })
      .addCase(adminDeleteGuest.fulfilled, (state, action) => {
        state.adminAll = state.adminAll.filter(g => g._id !== action.payload)
        state.adminTotal -= 1
      })
      .addCase(fetchAllGuestsForDropdown.fulfilled, (state, action) => {
        // Only update if adminAll is empty - don't overwrite admin fetch
        if (state.adminAll.length === 0) {
          state.adminAll = action.payload
        }
      });
  },
});

export const { setCategory } = guestsSlice.actions;
export default guestsSlice.reducer;


// ─── ADD BELOW EXISTING THUNKS ────────────────────────────────────────────────

export const adminFetchAllGuests = createAsyncThunk(
  'guests/adminFetchAll',
  async (params = {}, { rejectWithValue }) => {
    try {
      // Pass limit:100 and no isActive filter to get all guests
      const query = new URLSearchParams({ limit: 100, all: true, ...params }).toString()
      const res = await api.get(`/guests?${query}`)
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch guests')
    }
  }
)

export const adminCreateGuest = createAsyncThunk(
  'guests/adminCreate',
  async (data, { rejectWithValue }) => {
    try {
      const res = await api.post('/guests', data)
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to create guest')
    }
  }
)

export const adminUpdateGuest = createAsyncThunk(
  'guests/adminUpdate',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/guests/${id}`, data)
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update guest')
    }
  }
)

export const adminDeleteGuest = createAsyncThunk(
  'guests/adminDelete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/guests/${id}`)
      return id
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete guest')
    }
  }
)

export const fetchAllGuestsForDropdown = createAsyncThunk(
  'guests/fetchForDropdown',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get('/guests?limit=200&all=true')
      return res.data.data || []
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed')
    }
  }
)