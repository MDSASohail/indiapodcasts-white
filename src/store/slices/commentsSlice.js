// client/src/store/slices/commentsSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '@utils/api'

export const adminFetchAllComments = createAsyncThunk(
  'comments/adminFetchAll',
  async (params = {}, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams({ limit: 100, ...params }).toString()
      const res   = await api.get(`/comments?${query}`)
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch comments')
    }
  }
)

export const adminUpdateCommentStatus = createAsyncThunk(
  'comments/adminUpdateStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/comments/${id}/status`, { status })
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update comment')
    }
  }
)

export const adminDeleteComment = createAsyncThunk(
  'comments/adminDelete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/comments/${id}`)
      return id
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete comment')
    }
  }
)

const commentsSlice = createSlice({
  name: 'comments',
  initialState: {
    adminAll:     [],
    adminTotal:   0,
    adminLoading: false,
    adminError:   null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(adminFetchAllComments.pending, (state) => {
        state.adminLoading = true
        state.adminError   = null
      })
      .addCase(adminFetchAllComments.fulfilled, (state, action) => {
        state.adminLoading = false
        state.adminAll     = action.payload.data || []
        state.adminTotal   = action.payload.pagination?.total || 0
      })
      .addCase(adminFetchAllComments.rejected, (state, action) => {
        state.adminLoading = false
        state.adminError   = action.payload
      })
      .addCase(adminUpdateCommentStatus.fulfilled, (state, action) => {
        const idx = state.adminAll.findIndex(c => c._id === action.payload._id)
        if (idx !== -1) state.adminAll[idx] = action.payload
      })
      .addCase(adminDeleteComment.fulfilled, (state, action) => {
        state.adminAll   = state.adminAll.filter(c => c._id !== action.payload)
        state.adminTotal -= 1
      })
  },
})

export default commentsSlice.reducer