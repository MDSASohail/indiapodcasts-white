// client/src/store/slices/usersSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '@utils/api'

export const adminFetchAllUsers = createAsyncThunk(
  'users/adminFetchAll',
  async (params = {}, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams({ limit: 100, ...params }).toString()
      const res   = await api.get(`/users?${query}`)
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch users')
    }
  }
)

export const adminCreateUser = createAsyncThunk(
  'users/adminCreate',
  async (data, { rejectWithValue }) => {
    try {
      const res = await api.post('/users', data)
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to create user')
    }
  }
)

export const adminUpdateUser = createAsyncThunk(
  'users/adminUpdate',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/users/${id}`, data)
      return res.data.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update user')
    }
  }
)

export const adminDeleteUser = createAsyncThunk(
  'users/adminDelete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/users/${id}`)
      return id
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete user')
    }
  }
)

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    adminAll:     [],
    adminTotal:   0,
    adminLoading: false,
    adminError:   null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(adminFetchAllUsers.pending, (state) => {
        state.adminLoading = true
        state.adminError   = null
      })
      .addCase(adminFetchAllUsers.fulfilled, (state, action) => {
        state.adminLoading = false
        state.adminAll     = action.payload.data || []
        state.adminTotal   = action.payload.pagination?.total || 0
      })
      .addCase(adminFetchAllUsers.rejected, (state, action) => {
        state.adminLoading = false
        state.adminError   = action.payload
      })
      .addCase(adminCreateUser.fulfilled, (state, action) => {
        state.adminAll.unshift(action.payload)
        state.adminTotal += 1
      })
      .addCase(adminUpdateUser.fulfilled, (state, action) => {
        const idx = state.adminAll.findIndex(u => u._id === action.payload._id)
        if (idx !== -1) state.adminAll[idx] = action.payload
      })
      .addCase(adminDeleteUser.fulfilled, (state, action) => {
        state.adminAll   = state.adminAll.filter(u => u._id !== action.payload)
        state.adminTotal -= 1
      })
  },
})

export default usersSlice.reducer