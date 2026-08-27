// // import { createSlice } from "@reduxjs/toolkit";
// // import { videos } from "@data/videos";

// // const initialState = {
// //   all: videos,
// //   filtered: videos,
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
// //   } else if (sortBy === "popular") {
// //     result.sort((a, b) => {
// //       const aViews = parseInt(a.views?.replace(/[^0-9]/g, "") || 0);
// //       const bViews = parseInt(b.views?.replace(/[^0-9]/g, "") || 0);
// //       return bViews - aViews;
// //     });
// //   }

// //   return result;
// // };

// // const videosSlice = createSlice({
// //   name: "videos",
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
// //   videosSlice.actions;
// // export default videosSlice.reducer;



// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import api from "@utils/api";

// export const fetchVideos = createAsyncThunk(
//   "videos/fetchAll",
//   async (params = {}, { rejectWithValue }) => {
//     try {
//       const query = new URLSearchParams(params).toString();
//       const res = await api.get(`/videos?${query}`);
//       return res.data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || "Failed to fetch videos");
//     }
//   }
// );

// export const fetchVideoBySlug = createAsyncThunk(
//   "videos/fetchOne",
//   async (slug, { rejectWithValue }) => {
//     try {
//       const res = await api.get(`/videos/${slug}`);
//       return res.data.data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || "Video not found");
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
//   } else if (sortBy === "popular") {
//     result.sort((a, b) => {
//       const aV = parseInt(String(a.views).replace(/[^0-9]/g, "") || 0);
//       const bV = parseInt(String(b.views).replace(/[^0-9]/g, "") || 0);
//       return bV - aV;
//     });
//   }

//   return result;
// };

// const videosSlice = createSlice({
//   name: "videos",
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
//       .addCase(fetchVideos.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchVideos.fulfilled, (state, action) => {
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
//       .addCase(fetchVideos.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       .addCase(fetchVideoBySlug.pending, (state) => {
//         state.selectedLoading = true;
//       })
//       .addCase(fetchVideoBySlug.fulfilled, (state, action) => {
//         state.selectedLoading = false;
//         state.selected = action.payload;
//       })
//       .addCase(fetchVideoBySlug.rejected, (state, action) => {
//         state.selectedLoading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export const { setCategory, setSortBy, clearSelected } = videosSlice.actions;
// export default videosSlice.reducer;


import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@utils/api";
import { videos as fallbackData } from "@data/videos";

export const fetchVideos = createAsyncThunk(
  "videos/fetchAll",
  async (params = {}, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams(params).toString();
      const res = await api.get(`/videos?${query}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch videos"
      );
    }
  }
);

export const fetchVideoBySlug = createAsyncThunk(
  "videos/fetchOne",
  async (slug, { rejectWithValue }) => {
    try {
      const res = await api.get(`/videos/${slug}`);
      return res.data.data;
    } catch (err) {
      const fallback = fallbackData.find((v) => v.slug === slug);
      if (fallback) return fallback;
      return rejectWithValue(
        err.response?.data?.message || "Video not found"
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
    result.sort((a, b) => {
      const aV = parseInt(String(a.views).replace(/[^0-9]/g, "") || 0);
      const bV = parseInt(String(b.views).replace(/[^0-9]/g, "") || 0);
      return bV - aV;
    });
  }
  return result;
};

const videosSlice = createSlice({
  name: "videos",
  initialState: {
    all: [...fallbackData],
    filtered: filterAndSort(fallbackData, "all", "newest"),
    selected: null,
    category: "all",
    sortBy: "newest",
    pagination: null,
    loading: false,
    selectedLoading: false,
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

      state.filtered = filterAndSort(
        state.all,
        action.payload,
        state.sortBy
      );
    },

    setSortBy: (state, action) => {
      state.sortBy = action.payload;

      state.filtered = filterAndSort(
        state.all,
        state.category,
        action.payload
      );
    },

    setSelectedVideo: (state, action) => {
      state.selected = action.payload;
    },

    setSelectedVideo: (state, action) => {
      state.selected = action.payload;
      state.selectedLoading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchVideos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVideos.fulfilled, (state, action) => {
        state.loading = false;

        const serverVideos = action.payload?.data || [];

        if (serverVideos.length > 0) {
          state.all = serverVideos;

          state.filtered = filterAndSort(
            serverVideos,
            state.category,
            state.sortBy
          );

          state.pagination = action.payload?.pagination || null;
          state.usingFallback = false;
        } else {
          state.all = [...fallbackData];

          state.filtered = filterAndSort(
            fallbackData,
            state.category,
            state.sortBy
          );

          state.pagination = null;
          state.usingFallback = true;
        }
      })
      .addCase(fetchVideos.rejected, (state) => {
        state.loading = false;
        state.usingFallback = true;

        state.all = [...fallbackData];

        state.filtered = filterAndSort(
          fallbackData,
          state.category,
          state.sortBy
        );

        state.pagination = null;
      })
      .addCase(fetchVideoBySlug.pending, (state) => {
        state.selectedLoading = true;
      })
      .addCase(fetchVideoBySlug.fulfilled, (state, action) => {
        state.selectedLoading = false;
        state.selected = action.payload;
      })
      .addCase(fetchVideoBySlug.rejected, (state, action) => {
        state.selectedLoading = false;
        state.error = action.payload;
      })
      .addCase(adminFetchAllVideos.pending, (state) => {
        state.adminLoading = true
        state.adminError = null
      })
      .addCase(adminFetchAllVideos.fulfilled, (state, action) => {
        state.adminLoading = false
        state.adminAll = action.payload.data || []
        state.adminTotal = action.payload.pagination?.total || 0
      })
      .addCase(adminFetchAllVideos.rejected, (state, action) => {
        state.adminLoading = false
        state.adminError = action.payload
      })
      .addCase(adminCreateVideo.fulfilled, (state, action) => {
        state.adminAll.unshift(action.payload)
        state.adminTotal += 1
      })
      .addCase(adminUpdateVideo.fulfilled, (state, action) => {
        const idx = state.adminAll.findIndex(v => v._id === action.payload._id)
        if (idx !== -1) state.adminAll[idx] = action.payload
      })
      .addCase(adminDeleteVideo.fulfilled, (state, action) => {
        state.adminAll = state.adminAll.filter(v => v._id !== action.payload)
        state.adminTotal -= 1
      });
  },
});


export const {
  setCategory,
  setSortBy,
  setSelectedVideo,
  clearSelected,
} = videosSlice.actions;
export default videosSlice.reducer;


// ─── ADD BELOW EXISTING THUNKS ────────────────────────────────────────────────

export const adminFetchAllVideos = createAsyncThunk(
  'videos/adminFetchAll',
  async (params = {}, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams({ limit: 100, ...params }).toString()
      const res = await api.get(`/videos?${query}`)
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch videos')
    }
  }
)

export const adminCreateVideo = createAsyncThunk(
  'videos/adminCreate',
  async (data, { rejectWithValue }) => {
    try {
      const res = await api.post('/videos', data)
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to create video')
    }
  }
)

export const adminUpdateVideo = createAsyncThunk(
  'videos/adminUpdate',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/videos/${id}`, data)
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update video')
    }
  }
)

export const adminDeleteVideo = createAsyncThunk(
  'videos/adminDelete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/videos/${id}`)
      return id
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete video')
    }
  }
)