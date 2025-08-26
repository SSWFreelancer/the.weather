<script setup lang="ts">
import { useGeoStore } from "@/stores/geo";
import { formatDate } from "@/utils/formatDate";

const geoStore = useGeoStore();
</script>

<template>
  <div class="aside__details">
    <p>Weather Details</p>
    <ul>
      <li>
        Cloudy <span>{{ geoStore.point?.current.cloud_cover }}%</span>
      </li>
      <li>
        Summary <span>{{ geoStore.point?.current.summary }}</span>
      </li>
      <li>
        Wind <span>{{ geoStore.point?.current.wind.speed }}km/h</span>
      </li>
      <li>
        Rain <span>{{ geoStore.point?.current.precipitation.total }}mm</span>
      </li>
    </ul>
  </div>
</template>
