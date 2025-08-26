import { configureStore } from "@reduxjs/toolkit";
import apodReducer from "../features/apod/apodSlice";

const store = configureStore({
  reducer: {
    apod: apodReducer,
  },
});

export default store;