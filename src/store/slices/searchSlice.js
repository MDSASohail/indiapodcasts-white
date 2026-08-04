// // // import { createSlice } from "@reduxjs/toolkit";
// // // import { episodes } from "@data/episodes";
// // // import { videos } from "@data/videos";
// // // import { blogs } from "@data/blogs";
// // // import { shorts } from "@data/shorts";

// // // const initialState = {
// // //   query: "",
// // //   results: {
// // //     episodes: [],
// // //     videos: [],
// // //     blogs: [],
// // //     shorts: [],
// // //   },
// // //   loading: false,
// // //   hasSearched: false,
// // // };

// // // const searchSlice = createSlice({
// // //   name: "search",
// // //   initialState,
// // //   reducers: {
// // //     setQuery: (state, action) => {
// // //       state.query = action.payload;
// // //     },
// // //     performSearch: (state, action) => {
// // //       const q = action.payload.toLowerCase().trim();
// // //       state.query = action.payload;
// // //       state.loading = true;
// // //       state.hasSearched = true;

// // //       if (!q) {
// // //         state.results = { episodes: [], videos: [], blogs: [], shorts: [] };
// // //         state.loading = false;
// // //         return;
// // //       }

// // //       state.results.episodes = episodes.filter(
// // //         (e) =>
// // //           e.title.toLowerCase().includes(q) ||
// // //           e.description.toLowerCase().includes(q) ||
// // //           e.guest.toLowerCase().includes(q) ||
// // //           e.tags?.some((t) => t.toLowerCase().includes(q))
// // //       );

// // //       state.results.videos = videos.filter(
// // //         (v) =>
// // //           v.title.toLowerCase().includes(q) ||
// // //           v.description.toLowerCase().includes(q)
// // //       );

// // //       state.results.blogs = blogs.filter(
// // //         (b) =>
// // //           b.title.toLowerCase().includes(q) ||
// // //           b.excerpt.toLowerCase().includes(q) ||
// // //           b.tags?.some((t) => t.toLowerCase().includes(q))
// // //       );

// // //       state.results.shorts = shorts.filter(
// // //         (s) =>
// // //           s.title.toLowerCase().includes(q) ||
// // //           s.platform.toLowerCase().includes(q)
// // //       );

// // //       state.loading = false;
// // //     },
// // //     clearSearch: (state) => {
// // //       state.query = "";
// // //       state.results = { episodes: [], videos: [], blogs: [], shorts: [] };
// // //       state.hasSearched = false;
// // //     },
// // //   },
// // // });

// // // export const { setQuery, performSearch, clearSearch } = searchSlice.actions;
// // // export default searchSlice.reducer;


// // import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// // import api from "@utils/api";

// // export const performSearch = createAsyncThunk(
// //   "search/perform",
// //   async (query, { rejectWithValue }) => {
// //     try {
// //       const res = await api.get(`/search?q=${encodeURIComponent(query)}&limit=5`);
// //       return { results: res.data.data, query };
// //     } catch (err) {
// //       return rejectWithValue(err.response?.data?.message || "Search failed");
// //     }
// //   }
// // );

// // const searchSlice = createSlice({
// //   name: "search",
// //   initialState: {
// //     query: "",
// //     results: {
// //       episodes: [],
// //       videos: [],
// //       blogs: [],
// //       shorts: [],
// //       guests: [],
// //     },
// //     loading: false,
// //     hasSearched: false,
// //     error: null,
// //   },
// //   reducers: {
// //     setQuery: (state, action) => {
// //       state.query = action.payload;
// //     },
// //     clearSearch: (state) => {
// //       state.query = "";
// //       state.results = { episodes: [], videos: [], blogs: [], shorts: [], guests: [] };
// //       state.hasSearched = false;
// //       state.error = null;
// //     },
// //   },
// //   extraReducers: (builder) => {
// //     builder
// //       .addCase(performSearch.pending, (state) => {
// //         state.loading = true;
// //         state.error = null;
// //         state.hasSearched = true;
// //       })
// //       .addCase(performSearch.fulfilled, (state, action) => {
// //         state.loading = false;
// //         state.results = action.payload.results;
// //         state.query = action.payload.query;
// //       })
// //       .addCase(performSearch.rejected, (state, action) => {
// //         state.loading = false;
// //         state.error = action.payload;
// //       });
// //   },
// // });

// // export const { setQuery, clearSearch } = searchSlice.actions;
// // export default searchSlice.reducer;



// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import api from "@utils/api";

// export const performSearch = createAsyncThunk(
//   "search/perform",
//   async (query, { rejectWithValue }) => {
//     try {
//       const res = await api.get(
//         `/search?q=${encodeURIComponent(query)}&limit=6`
//       );
//       return { results: res.data.data, query };
//     } catch (err) {
//       return rejectWithValue(
//         err.response?.data?.message || "Search failed"
//       );
//     }
//   }
// );

// const searchSlice = createSlice({
//   name: "search",
//   initialState: {
//     query: "",
//     results: {
//       episodes: [],
//       videos: [],
//       blogs: [],
//       shorts: [],
//       guests: [],
//       team: [],
//     },
//     loading: false,
//     hasSearched: false,
//     error: null,
//   },
//   reducers: {
//     setQuery: (state, action) => {
//       state.query = action.payload;
//     },
//     clearSearch: (state) => {
//       state.query = "";
//       state.results = {
//         episodes: [],
//         videos: [],
//         blogs: [],
//         shorts: [],
//         guests: [],
//         team: [],
//       };
//       state.hasSearched = false;
//       state.error = null;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(performSearch.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//         state.hasSearched = true;
//       })
//       .addCase(performSearch.fulfilled, (state, action) => {
//         state.loading = false;
//         state.results = action.payload.results;
//         state.query = action.payload.query;
//       })
//       .addCase(performSearch.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export const { setQuery, clearSearch } = searchSlice.actions;
// export default searchSlice.reducer;


import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@utils/api";
import { episodes } from "@data/episodes";
import { videos } from "@data/videos";
import { blogs } from "@data/blogs";
import { shorts } from "@data/shorts";
import { guests } from "@data/guests";
import { team } from "@data/team";

// Fallback local search
const localSearch = (query) => {
  const q = query.toLowerCase().trim();
  if (!q) return { episodes: [], videos: [], blogs: [], shorts: [], guests: [], team: [], total: 0 };

  const matchEpisodes = episodes.filter(
    (e) =>
      e.title?.toLowerCase().includes(q) ||
      e.description?.toLowerCase().includes(q) ||
      e.guest?.toLowerCase().includes(q) ||
      e.tags?.some((t) => t.toLowerCase().includes(q))
  ).slice(0, 5);

  const matchVideos = videos.filter(
    (v) =>
      v.title?.toLowerCase().includes(q) ||
      v.description?.toLowerCase().includes(q)
  ).slice(0, 5);

  const matchBlogs = blogs.filter(
    (b) =>
      b.title?.toLowerCase().includes(q) ||
      b.excerpt?.toLowerCase().includes(q) ||
      b.tags?.some((t) => t.toLowerCase().includes(q))
  ).slice(0, 5);

  const matchShorts = shorts.filter(
    (s) => s.title?.toLowerCase().includes(q)
  ).slice(0, 5);

  const matchGuests = guests.filter(
    (g) =>
      g.name?.toLowerCase().includes(q) ||
      g.designation?.toLowerCase().includes(q) ||
      g.organization?.toLowerCase().includes(q)
  ).slice(0, 5);

  const matchTeam = team.filter(
    (t) =>
      t.name?.toLowerCase().includes(q) ||
      t.role?.toLowerCase().includes(q)
  ).slice(0, 5);

  const total =
    matchEpisodes.length +
    matchVideos.length +
    matchBlogs.length +
    matchShorts.length +
    matchGuests.length +
    matchTeam.length;

  return {
    episodes: matchEpisodes,
    videos: matchVideos,
    blogs: matchBlogs,
    shorts: matchShorts,
    guests: matchGuests,
    team: matchTeam,
    total,
  };
};

export const performSearch = createAsyncThunk(
  "search/perform",
  async (query, { rejectWithValue }) => {
    try {
      const res = await api.get(
        `/search?q=${encodeURIComponent(query)}&limit=6`
      );
      return { results: res.data.data, query, fromAPI: true };
    } catch (err) {
      // Fallback to local search
      const results = localSearch(query);
      return { results, query, fromAPI: false };
    }
  }
);

const searchSlice = createSlice({
  name: "search",
  initialState: {
    query: "",
    results: {
      episodes: [],
      videos: [],
      blogs: [],
      shorts: [],
      guests: [],
      team: [],
    },
    loading: false,
    hasSearched: false,
    error: null,
    fromAPI: false,
  },
  reducers: {
    setQuery: (state, action) => {
      state.query = action.payload;
    },
    clearSearch: (state) => {
      state.query = "";
      state.results = {
        episodes: [],
        videos: [],
        blogs: [],
        shorts: [],
        guests: [],
        team: [],
      };
      state.hasSearched = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(performSearch.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.hasSearched = true;
      })
      .addCase(performSearch.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload.results;
        state.query = action.payload.query;
        state.fromAPI = action.payload.fromAPI;
      })
      .addCase(performSearch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setQuery, clearSearch } = searchSlice.actions;
export default searchSlice.reducer;