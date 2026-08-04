// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import api from "@utils/api";

// export const fetchCategories = createAsyncThunk(
//   "categories/fetchAll",
//   async (_, { rejectWithValue }) => {
//     try {
//       const res = await api.get("/categories?active=true");
//       return res.data.data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || "Failed to fetch categories");
//     }
//   }
// );

// const categoriesSlice = createSlice({
//   name: "categories",
//   initialState: {
//     all: [],
//     loading: false,
//     error: null,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchCategories.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(fetchCategories.fulfilled, (state, action) => {
//         state.loading = false;
//         state.all = action.payload;
//       })
//       .addCase(fetchCategories.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export default categoriesSlice.reducer;


import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@utils/api";
import { CATEGORIES } from "@utils/constants";

// Fallback categories from constants
const fallbackCategories = CATEGORIES.filter((c) => c.id !== "all").map(
  (c, i) => ({
    _id: c.id,
    name: c.label,
    slug: c.id,
    color:
      c.id === "health-lifestyle"
        ? "#10B981"
        : c.id === "finance"
        ? "#F5C518"
        : c.id === "politics"
        ? "#EF4444"
        : "#8B5CF6",
    icon:
      c.id === "health-lifestyle"
        ? "FiHeart"
        : c.id === "finance"
        ? "FiTrendingUp"
        : c.id === "politics"
        ? "FiFlag"
        : "FiFilm",
    isActive: true,
    order: i + 1,
  })
);

export const fetchCategories = createAsyncThunk(
  "categories/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/categories?active=true");
      return res.data.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch categories"
      );
    }
  }
);

const categoriesSlice = createSlice({
  name: "categories",
  initialState: {
    all: fallbackCategories,
    loading: false,
    error: null,
    usingFallback: true,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload && action.payload.length > 0) {
          state.all = action.payload;
          state.usingFallback = false;
        }
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.loading = false;
        state.usingFallback = true;
      });
  },
});

export default categoriesSlice.reducer;