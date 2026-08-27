// client/src/store/slices/subscribersSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '@utils/api'

export const adminFetchAllSubscribers = createAsyncThunk(
  'subscribers/adminFetchAll',
  async (params = {}, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams({ limit: 200, ...params }).toString()
      const res   = await api.get(`/subscribers?${query}`)
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch subscribers')
    }
  }
)

export const adminAddSubscriber = createAsyncThunk(
  'subscribers/adminAdd',
  async (email, { rejectWithValue }) => {
    try {
      const res = await api.post('/subscribers/subscribe', { email })
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to add subscriber')
    }
  }
)

export const adminDeleteSubscriber = createAsyncThunk(
  'subscribers/adminDelete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/subscribers/${id}`)
      return id
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete subscriber')
    }
  }
)

const subscribersSlice = createSlice({
  name: 'subscribers',
  initialState: {
    adminAll:     [],
    adminTotal:   0,
    adminLoading: false,
    adminError:   null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(adminFetchAllSubscribers.pending, (state) => {
        state.adminLoading = true
        state.adminError   = null
      })
      .addCase(adminFetchAllSubscribers.fulfilled, (state, action) => {
        state.adminLoading = false
        state.adminAll     = action.payload.data || []
        state.adminTotal   = action.payload.pagination?.total || 0
      })
      .addCase(adminFetchAllSubscribers.rejected, (state, action) => {
        state.adminLoading = false
        state.adminError   = action.payload
      })
      .addCase(adminAddSubscriber.fulfilled, (state, action) => {
        if (action.payload) {
          state.adminAll.unshift(action.payload)
          state.adminTotal += 1
        }
      })
      .addCase(adminDeleteSubscriber.fulfilled, (state, action) => {
        state.adminAll   = state.adminAll.filter(s => s._id !== action.payload)
        state.adminTotal -= 1
      })
  },
})

export default subscribersSlice.reducer