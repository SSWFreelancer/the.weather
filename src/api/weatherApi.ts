import apiClient from "./axios";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
export const weatherApi = {
  getPoint(lat: number, lon: number) {
    return apiClient.get(`/point`, {
      params: {
        lat: lat,
        lon: lon,
        sections: "all",
        timezone: "UTC",
        language: "en",
        units: "metric",
        key: API_KEY,
      },
    });
  },
  getNearestPlace(lat: number, lon: number) {
    return apiClient.get(`/nearest_place`, {
      params: {
        lat: lat,
        lon: lon,
        key: API_KEY,
      },
    });
  },
  getWeatherByPlace(placeId: string) {
    return apiClient.get("point", {
      params: {
        place_id: placeId,
        sections: "all",
        language: "en",
        units: "metric",
        key: API_KEY,
      },
    });
  },
  getFindPlacesPrefix(text: string) {
    return apiClient.get("find_places_prefix", {
      params: {
        text: text,
        key: API_KEY,
      },
    });
  },
};
