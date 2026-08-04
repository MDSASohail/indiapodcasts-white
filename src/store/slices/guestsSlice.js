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
      });
  },
});

export const { setCategory } = guestsSlice.actions;
export default guestsSlice.reducer;