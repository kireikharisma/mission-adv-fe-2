import { configureStore } from "@reduxjs/toolkit";
import movieReducer from "../features/movies/movieSlice";
import continueWatchingReducer from "../features/continueWatching/continueWatchingSlice";

export const store = configureStore({
  reducer: {
    movies: movieReducer,
    continueWatching: continueWatchingReducer,
  },
});
