<script setup lang="ts">
import { onMounted } from "vue";
import { weatherApi } from "@/api/weatherApi";
import { getLocation } from "@/utils/location";
import { useGeoStore } from "@/stores/geo";
import Main from "@/components/layout/Main.vue";
import Sidebar from "@/components/layout/Sidebar.vue";

const geoStore = useGeoStore();

const fetchWeather = async (lat: number, lon: number) => {
  try {
    const { data: point } = await weatherApi.getPoint(lat, lon);
    const { data: area } = await weatherApi.getNearestPlace(lat, lon);
    geoStore.setPoint(point);
    geoStore.setArea(area.adm_area1);
  } catch (e) {
    console.error("Error fetching weather:", e);
  }
};

onMounted(async () => {
  try {
    const pos = await getLocation();
    const { latitude, longitude } = pos.coords;
    await fetchWeather(latitude, longitude);
  } catch (err) {
    console.error("Location not available:", err);
    await fetchWeather(51.5072, -0.1276);
  }
});
</script>

<template>
  <div class="home">
    <Main />
    <Sidebar />
  </div>
</template>

<style lang="scss" scoped>
@use "@/styles/variables.scss" as *;

.home {
  flex: 1 1 auto;
  display: grid;
  grid-template-columns: 2fr 1fr;
  height: 100vh;
  overflow: hidden;
  @media (max-width: $lg) {
    display: flex;
    flex-direction: column;
    height: auto;
    overflow: auto;
  }
}
</style>
