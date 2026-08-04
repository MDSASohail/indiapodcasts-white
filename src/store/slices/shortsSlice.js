// // import { createSlice } from "@reduxjs/toolkit";
// // import { shorts } from "@data/shorts";

// // const initialState = {
// //   all: shorts,
// //   filtered: shorts,
// //   category: "all",
// //   loading: false,
// // };

// // const shortsSlice = createSlice({
// //   name: "shorts",
// //   initialState,
// //   reducers: {
// //     setCategory: (state, action) => {
// //       state.category = action.payload;
// //       state.filtered =
// //         action.payload === "all"
// //           ? state.all
// //           : state.all.filter((s) => s.category === action.payload);
// //     },
// //   },
// // });

// // export const { setCategory } = shortsSlice.actions;
// // export default shortsSlice.reducer;






// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import api from "@utils/api";

// export const fetchShorts = createAsyncThunk(
//   "shorts/fetchAll",
//   async (params = {}, { rejectWithValue }) => {
//     try {
//       const query = new URLSearchParams(params).toString();
//       const res = await api.get(`/shorts?${query}`);
//       return res.data;
//     } catch (err) {
//       return rejectWithValue(
//         err.response?.data?.message || "Failed to fetch shorts"
//       );
//     }
//   }
// );

// // ── Helper ────────────────────────────────────────────────────
// const filterByCategory = (items, category) => {
//   if (category === "all") return [...items];
//   return items.filter((s) => {
//     const slug =
//       typeof s.category === "object" ? s.category?.slug : s.category;
//     return slug === category;
//   });
// };

// // ── Slice ─────────────────────────────────────────────────────
// const shortsSlice = createSlice({
//   name: "shorts",
//   initialState: {
//     all: [],
//     filtered: [],
//     category: "all",
//     loading: false,
//     error: null,
//   },
//   reducers: {
//     setCategory: (state, action) => {
//       state.category = action.payload;
//       state.filtered = filterByCategory(state.all, action.payload);
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchShorts.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchShorts.fulfilled, (state, action) => {
//         state.loading = false;
//         if (action.payload.data && action.payload.data.length > 0) {
//           state.all = action.payload.data;
//           state.filtered = filterByCategory(
//             action.payload.data,
//             state.category
//           );
//         }
//       })
//       .addCase(fetchShorts.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export const { setCategory } = shortsSlice.actions;
// export default shortsSlice.reducer;


import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@utils/api";
import { shorts as fallbackData } from "@data/shorts";

export const fetchShorts = createAsyncThunk(
  "shorts/fetchAll",
  async (params = {}, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams(params).toString();
      const res = await api.get(`/shorts?${query}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch shorts"
      );
    }
  }
);

const filterByCategory = (items, category) => {
  if (category === "all") return [...items];
  return items.filter((s) => {
    const slug =
      typeof s.category === "object" ? s.category?.slug : s.category;
    return slug === category;
  });
};

const shortsSlice = createSlice({
  name: "shorts",
  initialState: {
    all: fallbackData,
    filtered: fallbackData,
    category: "all",
    loading: false,
    error: null,
    usingFallback: true,
  },
  reducers: {
    setCategory: (state, action) => {
      state.category = action.payload;
      state.filtered = filterByCategory(state.all, action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchShorts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchShorts.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.data && action.payload.data.length > 0) {
          state.all = action.payload.data;
          state.filtered = filterByCategory(
            action.payload.data,
            state.category
          );
          state.usingFallback = false;
        }
      })
      .addCase(fetchShorts.rejected, (state) => {
        state.loading = false;
        state.usingFallback = true;
      });
  },
});

export const { setCategory } = shortsSlice.actions;
export default shortsSlice.reducer;