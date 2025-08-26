import { createAsyncThunk } from "@reduxjs/toolkit";
import nasaApi from "../../api/nasaApi";

//imagen del día
export const fetchApodToday = createAsyncThunk(
  "apod/fetchApodToday",
  async (_, { rejectWithValue }) => {
    try {
      const response = await nasaApi.get("apod");
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

//galería
export const fetchApodLastWeek = createAsyncThunk(
  "apod/fetchApodLastWeek",
  async (_, { rejectWithValue }) => {
    try {
      const today = new Date();
      const endDate = today.toISOString().split("T")[0];

      const startDateObj = new Date(today);
      startDateObj.setDate(today.getDate() - 6); // últimos 7 días
      const startDate = startDateObj.toISOString().split("T")[0];

      const response = await nasaApi.get("apod", {
        params: { start_date: startDate, end_date: endDate },
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

//Buscar imagen
export const fetchApodByDate = createAsyncThunk(
  "apod/fetchApodByDate",
  async (date, { rejectWithValue }) => {
    try {
      const response = await nasaApi.get("apod", { params: { date } });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);