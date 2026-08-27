import { configureStore } from "@reduxjs/toolkit";
import episodesReducer from "./slices/episodesSlice";
import videosReducer from "./slices/videosSlice";
import blogsReducer from "./slices/blogsSlice";
import guestsReducer from "./slices/guestsSlice";
import searchReducer from "./slices/searchSlice";
import uiReducer from "./slices/uiSlice";
import shortsReducer from "./slices/shortsSlice";
import settingsReducer from "./slices/settingsSlice";
import categoriesReducer from "./slices/categoriesSlice";
import teamReducer from "./slices/teamSlice";
import founderReducer from "./slices/founderSlice";
import authReducer from "./slices/authSlice";
import commentsReducer from './slices/commentsSlice'
import messagesReducer from './slices/messagesSlice'
import pitchesReducer from './slices/pitchesSlice'
import subscribersReducer from './slices/subscribersSlice'
import usersReducer from './slices/usersSlice'
import analyticsReducer from './slices/analyticsSlice'

const store = configureStore({
  reducer: {
    episodes: episodesReducer,
    videos: videosReducer,
    blogs: blogsReducer,
    guests: guestsReducer,
    search: searchReducer,
    ui: uiReducer,
    shorts: shortsReducer,
    settings: settingsReducer,
    categories: categoriesReducer,
    team: teamReducer,
    founder: founderReducer,
    auth: authReducer,
    comments: commentsReducer,
    messages: messagesReducer,
    pitches: pitchesReducer,
    subscribers: subscribersReducer,
    users: usersReducer,
    analytics: analyticsReducer,
  },
});

export default store;