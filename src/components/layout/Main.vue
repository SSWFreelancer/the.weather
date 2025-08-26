<script setup lang="ts">
import { ref, computed } from "vue";
import { useGeoStore } from "@/stores/geo";
import { formatDate } from "@/utils/formatDate";

import sunny from "@/assets/images/sunny.jpg";
import overcast from "@/assets/images/overcast.jpg";
import thunderstorm from "@/assets/images/thunderstorm.jpg";
import snow from "@/assets/images/snow.jpg";
import clear from "@/assets/images/clear.png";

const geoStore = useGeoStore();

const timeInfo = ref<string>("");

timeInfo.value = formatDate(new Date());

const backgrounds = [
  { range: [1, 6], img: sunny },
  { range: [7, 12], img: overcast },
  { range: [13, 18], img: thunderstorm },
  { range: [19, 25], img: snow },
  { range: [26, 32], img: clear },
  { range: [33, 36], img: thunderstorm },
];

const activeIndex = computed(() => {
  const icon = geoStore.point?.current.icon_num || 0;
  return backgrounds.findIndex(
    ({ range }) => icon >= range[0] && icon <= range[1]
  );
});

const weatherIconUrl = computed(() => {
  return `https://www.meteosource.com/static/img/ico/weather/${geoStore.point?.current.icon_num}.svg`;
});
</script>

<template>
  <div class="main">
    <div class="main__bg">
      <img
        v-if="geoStore.point"
        v-for="(bg, index) in backgrounds"
        :key="index"
        :src="bg.img"
        alt="Weather Background"
        :class="{ active: index === activeIndex }"
      />
      <img
        alt="Weather Background"
        :src="sunny"
        :class="{ active: !geoStore.point }"
      />
    </div>

    <div class="main__header">the.weather</div>

    <div class="main__body" v-if="geoStore.point">
      <div class="main__degree">
        {{ Math.round(geoStore.point.current.temperature) }}&#176;
      </div>

      <div class="main__content">
        <div class="main__wrapper">
          <p>{{ geoStore.area }}</p>
          <div class="main__info">{{ timeInfo }}</div>
        </div>

        <div class="main__type">
          <img :src="weatherIconUrl" alt="Weather Icon" />
          <span>{{ geoStore.point.current.summary }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use "@/styles/variables.scss" as *;
.main {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 40px;
  position: relative;
  padding: 50px;
  padding-left: 100px;
  @media (max-width: 1300px) {
    padding-left: 50px;
  }
  @media (max-width: $lg) {
    padding: 30px 20px;
  }
  & > * {
    position: relative;
    z-index: 2;
  }
  &__bg {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    & img {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      user-select: none;
      transition: opacity 0.3s ease 0s;
      opacity: 0;
      &.active {
        opacity: 1;
      }
    }
  }

  &__header {
    font-size: 18px;
  }

  &__body {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 40px;
    row-gap: 10px;
  }

  &__degree {
    font-size: 96px;
    font-weight: 600;
    @media (max-width: $md) {
      font-size: 72px;
    }
  }

  &__content {
    display: flex;
    align-items: flex-end;
    flex-wrap: wrap;
    gap: 25px;
    row-gap: 15px;
  }

  &__wrapper {
    display: flex;
    flex-direction: column;
    gap: 4px;
    & p {
      font-weight: 500;
      line-height: 1;
      font-size: 48px;
      @media (max-width: $md) {
        font-size: 36px;
      }
    }
  }

  &__type {
    display: flex;
    flex-direction: column;
    gap: 2px;
    font-size: 18px;
    & img {
      user-select: none;
      width: 40px;
      filter: grayscale(0) brightness(0) invert(1);
    }
  }
}
</style>
