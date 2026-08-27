// client/src/store/slices/reorderSlice.js

import { createAsyncThunk } from '@reduxjs/toolkit'
import api from '@utils/api'

export const saveEpisodeOrder = createAsyncThunk(
  'reorder/episodes',
  async (orderedIds, { rejectWithValue }) => {
    try {
      await api.put('/reorder/episodes', { orderedIds })
      return orderedIds
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to save episode order')
    }
  }
)

export const saveVideoOrder = createAsyncThunk(
  'reorder/videos',
  async (orderedIds, { rejectWithValue }) => {
    try {
      await api.put('/reorder/videos', { orderedIds })
      return orderedIds
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to save video order')
    }
  }
)

export const saveShortOrder = createAsyncThunk(
  'reorder/shorts',
  async (orderedIds, { rejectWithValue }) => {
    try {
      await api.put('/reorder/shorts', { orderedIds })
      return orderedIds
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to save short order')
    }
  }
)