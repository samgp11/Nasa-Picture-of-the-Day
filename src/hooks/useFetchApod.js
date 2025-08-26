import { useState, useEffect } from "react";
import nasaApi from "../api/nasaApi";

export function useFetchApodToday() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchToday = async () => {
      try {
        const res = await nasaApi.get("apod");
        setData(res.data);
      } catch (err) {
        setError(err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchToday();
  }, []);

  return { data, loading, error };
}

export function useFetchApodLastWeek() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLastWeek = async () => {
      try {
        const today = new Date();
        const endDate = today.toISOString().split("T")[0];

        const startDateObj = new Date(today);
        startDateObj.setDate(today.getDate() - 6);
        const startDate = startDateObj.toISOString().split("T")[0];

        const res = await nasaApi.get("apod", { params: { start_date: startDate, end_date: endDate } });
        setData(res.data);
      } catch (err) {
        setError(err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLastWeek();
  }, []);

  return { data, loading, error };
}

export function useFetchApodByDate(date) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!date) return;

    const fetchByDate = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await nasaApi.get("apod", { params: { date } });
        setData(res.data);
      } catch (err) {
        setError(err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchByDate();
  }, [date]);

  return { data, loading, error };
}