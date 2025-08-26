import { createSlice } from "@reduxjs/toolkit";
import { fetchApodToday, fetchApodLastWeek, fetchApodByDate } from "./apodThunks";

const initialState = {
  today: null,
  gallery: [],
  searchResult: null,
  loading: false,
  error: null,
};

const apodSlice = createSlice({
  name: "apod",
  initialState,
  reducers: {
    clearSearch: (state) => {
      state.searchResult = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    //Imagen del día
    builder
      .addCase(fetchApodToday.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchApodToday.fulfilled, (state, action) => {
        state.loading = false;
        state.today = action.payload;
      })
      .addCase(fetchApodToday.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    //Galería
    builder
      .addCase(fetchApodLastWeek.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchApodLastWeek.fulfilled, (state, action) => {
        state.loading = false;
        state.gallery = action.payload;
      })
      .addCase(fetchApodLastWeek.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    //Buscar
    builder
      .addCase(fetchApodByDate.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchApodByDate.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResult = action.payload;
      })
      .addCase(fetchApodByDate.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSearch } = apodSlice.actions;
export default apodSlice.reducer;