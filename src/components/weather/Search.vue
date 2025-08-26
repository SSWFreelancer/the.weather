<script setup lang="ts">
import { weatherApi } from "@/api/weatherApi";
import { useGeoStore } from "@/stores/geo";
import { ref } from "vue";
const geoStore = useGeoStore();

const searchedText = ref("");

const searchLocation = async () => {
  const { data: search } = await weatherApi.getFindPlacesPrefix(
    searchedText.value
  );

  const searchRes = search[0];
  const { data } = await weatherApi.getWeatherByPlace(searchRes.place_id);
  geoStore.setPoint(data);
  geoStore.setArea(searchRes.name);

  searchedText.value = "";
};
</script>

<template>
  <form class="aside__search" @submit.prevent="searchLocation">
    <input
      type="text"
      v-model="searchedText"
      placeholder="Another location..."
    />
    <button>
      <img src="@/assets/icons/search.svg" alt="" />
    </button>
  </form>
</template>
