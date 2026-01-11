import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getMovies } from "../../services/moviesApi";

export const fetchMovies = createAsyncThunk("movies/fetchMovies", async () => {
  return await getMovies();
});

const movieSlice = createSlice({
  name: "movies",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default movieSlice.reducer;
