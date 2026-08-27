// // import { createSlice } from "@reduxjs/toolkit";
// // import { episodes } from "@data/episodes";

// // const initialState = {
// //   all: episodes,
// //   filtered: episodes,
// //   selected: null,
// //   category: "all",
// //   sortBy: "newest",
// //   loading: false,
// //   error: null,
// // };

// // const episodesSlice = createSlice({
// //   name: "episodes",
// //   initialState,
// //   reducers: {
// //     setCategory: (state, action) => {
// //       state.category = action.payload;
// //       state.filtered = filterAndSort(
// //         state.all,
// //         action.payload,
// //         state.sortBy
// //       );
// //     },
// //     setSortBy: (state, action) => {
// //       state.sortBy = action.payload;
// //       state.filtered = filterAndSort(
// //         state.all,
// //         state.category,
// //         action.payload
// //       );
// //     },
// //     setSelected: (state, action) => {
// //       state.selected = action.payload;
// //     },
// //     clearSelected: (state) => {
// //       state.selected = null;
// //     },
// //   },
// // });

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

// // export const { setCategory, setSortBy, setSelected, clearSelected } =
// //   episodesSlice.actions;
// // export default episodesSlice.reducer;


// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import api from "@utils/api";

// // ── Async Thunks ─────────────────────────────────────────────

// export const fetchEpisodes = createAsyncThunk(
//   "episodes/fetchAll",
//   async (params = {}, { rejectWithValue }) => {
//     try {
//       const query = new URLSearchParams(params).toString();
//       const res = await api.get(`/episodes?${query}`);
//       return res.data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || "Failed to fetch episodes");
//     }
//   }
// );

// export const fetchEpisodeBySlug = createAsyncThunk(
//   "episodes/fetchOne",
//   async (slug, { rejectWithValue }) => {
//     try {
//       const res = await api.get(`/episodes/${slug}`);
//       return res.data.data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || "Episode not found");
//     }
//   }
// );

// // ── Initial State ─────────────────────────────────────────────

// const initialState = {
//   all: [],
//   filtered: [],
//   selected: null,
//   category: "all",
//   sortBy: "newest",
//   pagination: null,
//   loading: false,
//   selectedLoading: false,
//   error: null,
// };

// // ── Helpers ───────────────────────────────────────────────────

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
//   } else if (sortBy === "popular") {
//     result.sort((a, b) => (b.views || 0) - (a.views || 0));
//   }

//   return result;
// };

// // ── Slice ─────────────────────────────────────────────────────

// const episodesSlice = createSlice({
//   name: "episodes",
//   initialState,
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
//       state.error = null;
//     },
//     clearError: (state) => {
//       state.error = null;
//     },
//   },
//   extraReducers: (builder) => {
//     // Fetch All
//     builder
//       .addCase(fetchEpisodes.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchEpisodes.fulfilled, (state, action) => {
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
//       .addCase(fetchEpisodes.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });

//     // Fetch One
//     builder
//       .addCase(fetchEpisodeBySlug.pending, (state) => {
//         state.selectedLoading = true;
//         state.error = null;
//       })
//       .addCase(fetchEpisodeBySlug.fulfilled, (state, action) => {
//         state.selectedLoading = false;
//         state.selected = action.payload;
//       })
//       .addCase(fetchEpisodeBySlug.rejected, (state, action) => {
//         state.selectedLoading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export const { setCategory, setSortBy, clearSelected, clearError } = episodesSlice.actions;
// export default episodesSlice.reducer;


import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@utils/api";
import { episodes as fallbackData } from "@data/episodes";

export const fetchEpisodes = createAsyncThunk(
  "episodes/fetchAll",
  async (params = {}, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams(params).toString();
      const res = await api.get(`/episodes?${query}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch episodes"
      );
    }
  }
);

export const fetchEpisodeBySlug = createAsyncThunk(
  "episodes/fetchOne",
  async (slug, { rejectWithValue }) => {
    try {
      const res = await api.get(`/episodes/${slug}`);
      return res.data.data;
    } catch (err) {
      // Try fallback data
      const fallback = fallbackData.find((e) => e.slug === slug);
      if (fallback) return fallback;
      return rejectWithValue(
        err.response?.data?.message || "Episode not found"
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
  } else if (sortBy === "popular") {
    result.sort((a, b) => (b.views || 0) - (a.views || 0));
  }
  return result;
};

const episodesSlice = createSlice({
  name: "episodes",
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
    // ADD these fields to initialState:
    adminAll: [],
    adminTotal: 0,
    adminLoading: false,
    adminError: null,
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
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEpisodes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEpisodes.fulfilled, (state, action) => {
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
        // If empty array returned, keep fallback data
      })
      .addCase(fetchEpisodes.rejected, (state) => {
        state.loading = false;
        // Keep fallback data, don't clear it
        state.usingFallback = true;
      })
      .addCase(fetchEpisodeBySlug.pending, (state) => {
        state.selectedLoading = true;
        state.error = null;
      })
      .addCase(fetchEpisodeBySlug.fulfilled, (state, action) => {
        state.selectedLoading = false;
        state.selected = action.payload;
      })
      .addCase(fetchEpisodeBySlug.rejected, (state, action) => {
        state.selectedLoading = false;
        state.error = action.payload;
      })
      // ─── ADD INSIDE extraReducers builder ────────────────────────────────────────

      // Admin fetch all
      .addCase(adminFetchAllEpisodes.pending, (state) => {
        state.adminLoading = true
        state.adminError = null
      })
      .addCase(adminFetchAllEpisodes.fulfilled, (state, action) => {
        state.adminLoading = false
        state.adminAll = action.payload.data || []
        state.adminTotal = action.payload.pagination?.total || 0
      })
      .addCase(adminFetchAllEpisodes.rejected, (state, action) => {
        state.adminLoading = false
        state.adminError = action.payload
      })

      // Admin create
      .addCase(adminCreateEpisode.fulfilled, (state, action) => {
        state.adminAll.unshift(action.payload)
        state.adminTotal += 1
      })

      // Admin update
      .addCase(adminUpdateEpisode.fulfilled, (state, action) => {
        const idx = state.adminAll.findIndex(e => e._id === action.payload._id)
        if (idx !== -1) state.adminAll[idx] = action.payload
      })

      // Admin delete
      .addCase(adminDeleteEpisode.fulfilled, (state, action) => {
        state.adminAll = state.adminAll.filter(e => e._id !== action.payload)
        state.adminTotal -= 1
      })

      // Admin toggle featured
      .addCase(adminToggleFeatured.fulfilled, (state, action) => {
        const ep = state.adminAll.find(e => e._id === action.payload.id)
        if (ep) ep.featured = action.payload.featured
      });


  },
});

export const { setCategory, setSortBy, clearSelected, clearError } =
  episodesSlice.actions;
export default episodesSlice.reducer;



// ─── ADD THESE BELOW YOUR EXISTING THUNKS ────────────────────────────────────

export const adminFetchAllEpisodes = createAsyncThunk(
  'episodes/adminFetchAll',
  async (params = {}, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams({ limit: 100, ...params }).toString()
      const res = await api.get(`/episodes?${query}`)
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch episodes')
    }
  }
)

export const adminCreateEpisode = createAsyncThunk(
  'episodes/adminCreate',
  async (data, { rejectWithValue }) => {
    try {
      const res = await api.post('/episodes', data)
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to create episode')
    }
  }
)

export const adminUpdateEpisode = createAsyncThunk(
  'episodes/adminUpdate',
  async ({ id, data }, { rejectWithValue }) => {
    console.log("Data is in slice", data)
    try {
      const res = await api.put(`/episodes/${id}`, data)
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update episode')
    }
  }
)

export const adminDeleteEpisode = createAsyncThunk(
  'episodes/adminDelete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/episodes/${id}`)
      return id
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete episode')
    }
  }
)

export const adminToggleFeatured = createAsyncThunk(
  'episodes/adminToggleFeatured',
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.put(`/episodes/${id}/featured`)
      return { id, featured: res.data.data.featured }
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to toggle featured')
    }
  }
)