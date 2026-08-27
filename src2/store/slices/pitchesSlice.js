// client/src/store/slices/pitchesSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '@utils/api'

export const adminFetchAllPitches = createAsyncThunk(
  'pitches/adminFetchAll',
  async (params = {}, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams({ limit: 100, ...params }).toString()
      const res   = await api.get(`/pitch?${query}`)
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch pitches')
    }
  }
)

export const adminUpdatePitchStatus = createAsyncThunk(
  'pitches/adminUpdateStatus',
  async ({ id, status, notes }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/pitch/${id}/status`, { status, notes })
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update pitch')
    }
  }
)

export const adminDeletePitch = createAsyncThunk(
  'pitches/adminDelete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/pitch/${id}`)
      return id
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete pitch')
    }
  }
)

const pitchesSlice = createSlice({
  name: 'pitches',
  initialState: {
    adminAll:     [],
    adminTotal:   0,
    adminLoading: false,
    adminError:   null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(adminFetchAllPitches.pending, (state) => {
        state.adminLoading = true
        state.adminError   = null
      })
      .addCase(adminFetchAllPitches.fulfilled, (state, action) => {
        state.adminLoading = false
        state.adminAll     = action.payload.data || []
        state.adminTotal   = action.payload.pagination?.total || 0
      })
      .addCase(adminFetchAllPitches.rejected, (state, action) => {
        state.adminLoading = false
        state.adminError   = action.payload
      })
      .addCase(adminUpdatePitchStatus.fulfilled, (state, action) => {
        const idx = state.adminAll.findIndex(p => p._id === action.payload._id)
        if (idx !== -1) state.adminAll[idx] = action.payload
      })
      .addCase(adminDeletePitch.fulfilled, (state, action) => {
        state.adminAll   = state.adminAll.filter(p => p._id !== action.payload)
        state.adminTotal -= 1
      })
  },
})

export default pitchesSlice.reducer