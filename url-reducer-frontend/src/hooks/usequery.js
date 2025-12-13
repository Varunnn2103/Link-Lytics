import { useQuery } from "@tanstack/react-query";
import api from "../api/api";

export const useFetchMyShortUrls = (token, onError) => {
  return useQuery({
    queryKey: ["my-shortenurls", token], // include token in key for caching
    queryFn: async () => {
      const response = await api.get("/api/urls/myurls", {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: "Bearer " + token,
        },
      });

      // axios response shape: { data: [...] }
      return response.data;
    },
    select: (data) => {
      // data is already response.data (array of urls)
      const sortedData = [...data].sort(
        (a, b) => new Date(b.createdDate) - new Date(a.createdDate)
      );
      return sortedData;
    },
    onError,
    staleTime: 5000,
    enabled: !!token, // don't fire without a token
  });
};

export const useFetchTotalClicks = (token, onError) => {
  return useQuery({
    queryKey: ["url-totalclick", token],
    queryFn: async () => {
      const response = await api.get(
        "/api/urls/totalClicks?startDate=2024-01-01&endDate=2025-12-31",
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: "Bearer " + token,
          },
        }
      );

      // axios response: { data: { "2024-01-01": 120, ... } }
      return response.data;
    },
    select: (data) => {
      // data is that object with date -> count
      const convertToArray = Object.keys(data).map((key) => ({
        clickDate: key,
        count: data[key],
      }));

      // [
      //   { clickDate: "2024-01-01", count: 120 },
      //   { clickDate: "2024-01-02", count: 95 },
      //   ...
      // ]
      return convertToArray;
    },
    onError,
    staleTime: 5000,
    enabled: !!token,
  });
};
