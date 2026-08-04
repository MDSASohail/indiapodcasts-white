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
      });
  },
});

export default teamSlice.reducer;