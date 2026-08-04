// // import { createSlice } from "@reduxjs/toolkit";
// // import { blogs } from "@data/blogs";

// // const initialState = {
// //   all: blogs,
// //   filtered: blogs,
// //   selected: null,
// //   category: "all",
// //   sortBy: "newest",
// //   loading: false,
// //   error: null,
// // };

// // const filterAndSort = (items, category, sortBy) => {
// //   let result = category === "all"
// //     ? [...items]
// //     : items.filter((item) => item.category === category);

// //   if (sortBy === "newest") {
// //     result.sort((a, b) => new Date(b.date) - new Date(a.date));
// //   } else if (sortBy === "oldest") {
// //     result.sort((a, b) => new Date(a.date) - new Date(b.date));
// //   }

// //   return result;
// // };

// // const blogsSlice = createSlice({
// //   name: "blogs",
// //   initialState,
// //   reducers: {
// //     setCategory: (state, action) => {
// //       state.category = action.payload;
// //       state.filtered = filterAndSort(state.all, action.payload, state.sortBy);
// //     },
// //     setSortBy: (state, action) => {
// //       state.sortBy = action.payload;
// //       state.filtered = filterAndSort(state.all, state.category, action.payload);
// //     },
// //     setSelected: (state, action) => {
// //       state.selected = action.payload;
// //     },
// //     clearSelected: (state) => {
// //       state.selected = null;
// //     },
// //   },
// // });

// // export const { setCategory, setSortBy, setSelected, clearSelected } =
// //   blogsSlice.actions;
// // export default blogsSlice.reducer;


// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import api from "@utils/api";

// export const fetchBlogs = createAsyncThunk(
//   "blogs/fetchAll",
//   async (params = {}, { rejectWithValue }) => {
//     try {
//       const query = new URLSearchParams(params).toString();
//       const res = await api.get(`/blogs?${query}`);
//       return res.data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || "Failed to fetch blogs");
//     }
//   }
// );

// export const fetchBlogBySlug = createAsyncThunk(
//   "blogs/fetchOne",
//   async (slug, { rejectWithValue }) => {
//     try {
//       const res = await api.get(`/blogs/${slug}`);
//       return res.data.data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || "Blog not found");
//     }
//   }
// );

// const filterAndSort = (items, category, sortBy) => {
//   let result =
//     category === "all"
//       ? [...items]
//       : items.filter(
//         (item) =>
//           item.category?.slug === category ||
//           item.category === category
//       );

//   if (sortBy === "newest") {
//     result.sort((a, b) => new Date(b.publishedAt || b.createdAt) - new Date(a.publishedAt || a.createdAt));
//   } else if (sortBy === "oldest") {
//     result.sort((a, b) => new Date(a.publishedAt || a.createdAt) - new Date(b.publishedAt || b.createdAt));
//   }

//   return result;
// };

// const blogsSlice = createSlice({
//   name: "blogs",
//   initialState: {
//     all: [],
//     filtered: [],
//     selected: null,
//     category: "all",
//     sortBy: "newest",
//     pagination: null,
//     loading: false,
//     selectedLoading: false,
//     error: null,
//   },
//   reducers: {
//     setCategory: (state, action) => {
//       state.category = action.payload;
//       state.filtered = filterAndSort(state.all, action.payload, state.sortBy);
//     },
//     setSortBy: (state, action) => {
//       state.sortBy = action.payload;
//       state.filtered = filterAndSort(state.all, state.category, action.payload);
//     },
//     clearSelected: (state) => {
//       state.selected = null;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchBlogs.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchBlogs.fulfilled, (state, action) => {
//         state.loading = false;
//         // Only update if API returned data
//         if (action.payload.data && action.payload.data.length > 0) {
//           state.all = action.payload.data;
//           state.filtered = filterAndSort(
//             action.payload.data,
//             state.category,
//             state.sortBy
//           );
//         }
//         state.pagination = action.payload.pagination;
//       })
//       .addCase(fetchBlogs.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       .addCase(fetchBlogBySlug.pending, (state) => {
//         state.selectedLoading = true;
//       })
//       .addCase(fetchBlogBySlug.fulfilled, (state, action) => {
//         state.selectedLoading = false;
//         state.selected = action.payload;
//       })
//       .addCase(fetchBlogBySlug.rejected, (state, action) => {
//         state.selectedLoading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export const { setCategory, setSortBy, clearSelected } = blogsSlice.actions;
// export default blogsSlice.reducer;


import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@utils/api";
import { blogs as fallbackData } from "@data/blogs";

export const fetchBlogs = createAsyncThunk(
  "blogs/fetchAll",
  async (params = {}, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams(params).toString();
      const res = await api.get(`/blogs?${query}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch blogs"
      );
    }
  }
);

export const fetchBlogBySlug = createAsyncThunk(
  "blogs/fetchOne",
  async (slug, { rejectWithValue }) => {
    try {
      const res = await api.get(`/blogs/${slug}`);
      return res.data.data;
    } catch (err) {
      const fallback = fallbackData.find((b) => b.slug === slug);
      if (fallback) return fallback;
      return rejectWithValue(
        err.response?.data?.message || "Blog not found"
      );
    }
  }
);

const filterAndSort = (items, category, sortBy) => {
  let result =
    category === "all"
      ? [...items]
      : items.filter((item) => {
          const slug =
            typeof item.category === "object"
              ? item.category?.slug
              : item.category;
          return slug === category;
        });

  if (sortBy === "newest") {
    result.sort(
      (a, b) =>
        new Date(b.publishedAt || b.date || b.createdAt) -
        new Date(a.publishedAt || a.date || a.createdAt)
    );
  } else if (sortBy === "oldest") {
    result.sort(
      (a, b) =>
        new Date(a.publishedAt || a.date || a.createdAt) -
        new Date(b.publishedAt || b.date || b.createdAt)
    );
  }
  return result;
};

const blogsSlice = createSlice({
  name: "blogs",
  initialState: {
    all: fallbackData,
    filtered: fallbackData,
    selected: null,
    category: "all",
    sortBy: "newest",
    pagination: null,
    loading: false,
    selectedLoading: false,
    error: null,
    usingFallback: true,
  },
  reducers: {
    setCategory: (state, action) => {
      state.category = action.payload;
      state.filtered = filterAndSort(state.all, action.payload, state.sortBy);
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
      state.filtered = filterAndSort(state.all, state.category, action.payload);
    },
    clearSelected: (state) => {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBlogs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBlogs.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.data && action.payload.data.length > 0) {
          state.all = action.payload.data;
          state.filtered = filterAndSort(
            action.payload.data,
            state.category,
            state.sortBy
          );
          state.pagination = action.payload.pagination;
          state.usingFallback = false;
        }
      })
      .addCase(fetchBlogs.rejected, (state) => {
        state.loading = false;
        state.usingFallback = true;
      })
      .addCase(fetchBlogBySlug.pending, (state) => {
        state.selectedLoading = true;
      })
      .addCase(fetchBlogBySlug.fulfilled, (state, action) => {
        state.selectedLoading = false;
        state.selected = action.payload;
      })
      .addCase(fetchBlogBySlug.rejected, (state, action) => {
        state.selectedLoading = false;
        state.error = action.payload;
      });
  },
});

export const { setCategory, setSortBy, clearSelected } = blogsSlice.actions;
export default blogsSlice.reducer;