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
    adminAll: [],
    adminLoading: false,
    adminError: null,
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
      })
      .addCase(adminFetchAllCategories.pending, (state) => {
        state.adminLoading = true
        state.adminError = null
      })
      .addCase(adminFetchAllCategories.fulfilled, (state, action) => {
        state.adminLoading = false
        state.adminAll = action.payload || []
      })
      .addCase(adminFetchAllCategories.rejected, (state, action) => {
        state.adminLoading = false
        state.adminError = action.payload
      })
      .addCase(adminCreateCategory.fulfilled, (state, action) => {
        state.adminAll.push(action.payload)
        state.adminAll.sort((a, b) => a.order - b.order)
      })
      .addCase(adminUpdateCategory.fulfilled, (state, action) => {
        const idx = state.adminAll.findIndex(c => c._id === action.payload._id)
        if (idx !== -1) state.adminAll[idx] = action.payload
        state.adminAll.sort((a, b) => a.order - b.order)
      })
      .addCase(adminDeleteCategory.fulfilled, (state, action) => {
        state.adminAll = state.adminAll.filter(c => c._id !== action.payload)
      });
  },
});

export default categoriesSlice.reducer;


// ─── ADD BELOW EXISTING THUNKS ────────────────────────────────────────────────

export const adminFetchAllCategories = createAsyncThunk(
  'categories/adminFetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get('/categories')
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch categories')
    }
  }
)

export const adminCreateCategory = createAsyncThunk(
  'categories/adminCreate',
  async (data, { rejectWithValue }) => {
    try {
      const res = await api.post('/categories', data)
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to create category')
    }
  }
)

export const adminUpdateCategory = createAsyncThunk(
  'categories/adminUpdate',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/categories/${id}`, data)
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update category')
    }
  }
)

export const adminDeleteCategory = createAsyncThunk(
  'categories/adminDelete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/categories/${id}`)
      return id
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete category')
    }
  }
)