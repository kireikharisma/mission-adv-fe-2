import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getContinueWatching,
  addContinueWatching,
  deleteContinueWatching,
} from "../../services/continueWatchingApi";

export const fetchContinueWatching = createAsyncThunk(
  "continueWatching/fetch",
  async () => {
    return await getContinueWatching();
  }
);

export const addCW = createAsyncThunk("continueWatching/add", async (movie) => {
  await addContinueWatching(movie);
  return movie;
});

export const deleteCW = createAsyncThunk(
  "continueWatching/delete",
  async (id) => {
    await deleteContinueWatching(id);
    return id;
  }
);

const continueWatchingSlice = createSlice({
  name: "continueWatching",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchContinueWatching.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchContinueWatching.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchContinueWatching.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addCW.fulfilled, (state, action) => {
        state.data.push(action.payload);
      })
      .addCase(deleteCW.fulfilled, (state, action) => {
        state.data = state.data.filter((item) => item.id !== action.payload);
      });
  },
});

export default continueWatchingSlice.reducer;
