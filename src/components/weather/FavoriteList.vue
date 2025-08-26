<script setup lang="ts">
import { weatherApi } from "@/api/weatherApi";
import { useGeoStore } from "@/stores/geo";

const geoStore = useGeoStore();

const favorites = [
  { name: "Andijan", id: "andijan" },
  { name: "Bukhara", id: "bukhara" },
  { name: "Fergana", id: "fergana" },
  { name: "Jizzakh", id: "jizzax" },
  { name: "Kashkadarya", id: "qashqadaryo-province" },
  { name: "Khorezm", id: "xorazm-viloyati" },
  { name: "Namangan", id: "namangan" },
  { name: "Navoi", id: "navoiy" },
  { name: "Samarkand", id: "samarkand" },
  { name: "Syrdarya", id: "syrdarya" },
  { name: "Surkhandarya", id: "surxondaryo-viloyati-1114926" },
  { name: "Tashkent R.", id: "toshkent-viloyati" },
  { name: "Karakalpakstan", id: "karakalpakstan" },
  { name: "Tashkent", id: "tashkent" },
];

const selectCity = async (placeId: string, name: string) => {
  const { data: point } = await weatherApi.getWeatherByPlace(placeId);
  geoStore.setPoint(point);
  geoStore.setArea(name);
};
</script>

<template>
  <ul class="aside__favorites">
    <li
      v-for="city in favorites"
      :key="city.id"
      @click="selectCity(city.id, city.name)"
      :class="{ active: city.name === geoStore.area }"
    >
      {{ city.name }}
    </li>
  </ul>
</template>
