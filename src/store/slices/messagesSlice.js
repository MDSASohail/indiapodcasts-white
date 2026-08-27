// client/src/store/slices/messagesSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '@utils/api'

export const adminFetchAllMessages = createAsyncThunk(
  'messages/adminFetchAll',
  async (params = {}, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams({ limit: 100, ...params }).toString()
      const res   = await api.get(`/contact?${query}`)
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch messages')
    }
  }
)

export const adminUpdateMessageStatus = createAsyncThunk(
  'messages/adminUpdateStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/contact/${id}/status`, { status })
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update message')
    }
  }
)

export const adminDeleteMessage = createAsyncThunk(
  'messages/adminDelete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/contact/${id}`)
      return id
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete message')
    }
  }
)

const messagesSlice = createSlice({
  name: 'messages',
  initialState: {
    adminAll:     [],
    adminTotal:   0,
    adminLoading: false,
    adminError:   null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(adminFetchAllMessages.pending, (state) => {
        state.adminLoading = true
        state.adminError   = null
      })
      .addCase(adminFetchAllMessages.fulfilled, (state, action) => {
        state.adminLoading = false
        state.adminAll     = action.payload.data || []
        state.adminTotal   = action.payload.pagination?.total || 0
      })
      .addCase(adminFetchAllMessages.rejected, (state, action) => {
        state.adminLoading = false
        state.adminError   = action.payload
      })
      .addCase(adminUpdateMessageStatus.fulfilled, (state, action) => {
        const idx = state.adminAll.findIndex(m => m._id === action.payload._id)
        if (idx !== -1) state.adminAll[idx] = action.payload
      })
      .addCase(adminDeleteMessage.fulfilled, (state, action) => {
        state.adminAll   = state.adminAll.filter(m => m._id !== action.payload)
        state.adminTotal -= 1
      })
  },
})

export default messagesSlice.reducer