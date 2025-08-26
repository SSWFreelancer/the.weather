<script setup lang="ts">
import Search from "@/components/weather/Search.vue";
import FavoriteList from "@/components/weather/FavoriteList.vue";
import WeatherDetails from "@/components/weather/WeatherDetails.vue";
</script>

<template>
  <div class="aside">
    <Search />
    <FavoriteList />
    <WeatherDetails />
  </div>
</template>

<style lang="scss">
@use "@/styles/variables.scss" as *;
.aside {
  padding: 50px;
  display: flex;
  flex-direction: column;
  gap: 50px;
  justify-content: space-between;
  background: linear-gradient(180deg, #2a5f86 60%, #6d828d 100%);
  overflow-y: auto;
  @media (max-width: 1300px) {
    padding: 40px 30px;
    gap: 40px;
  }
  @media (max-width: $lg) {
    padding: 30px 20px;
    gap: 30px;
    flex: 1 1 auto;
    justify-content: stretch;
  }
  &__search {
    display: flex;
    align-items: flex-end;
    gap: 15px;
    & input {
      flex: 1 1 auto;
      padding: 10px 0px;
      font-size: 16px;
      color: #ffffff;
      background: none;
      font-weight: 400;
      border-bottom: 1px solid rgba(255, 255, 255, 0.3);
      &::placeholder {
        color: #ffffff;
        opacity: 0.7;
        transition: opacity 0.3s ease 0s;
      }
      &:focus::placeholder {
        opacity: 0;
      }
    }
    & button {
      width: 100px;
      height: 100px;
      background: #45aaf1ff;
      margin-top: -50px;
      margin-right: -50px;
      & img {
        width: 32px;
        user-select: none;
      }
      transition: background 0.3s ease 0s;
      @media (max-width: 1300px) {
        width: 70px;
        height: 70px;
        margin-top: 0;
        margin-right: -30px;
      }
      @media (max-width: $lg) {
        margin-top: 0px;
        margin-right: 0px;
        margin-right: -20px;
      }
      @media (max-width: $sm) {
        margin-right: 0;
        width: 50px;
        height: 50px;
        & img {
          width: 24px;
        }
      }

      @media (any-hover: hover) {
        &:hover {
          background: #2d98f0ff;
        }
      }
    }
  }
  &__details {
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding-bottom: 20px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.3);
    & ul {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding-left: 0;
      list-style: none;
      font-size: 14px;
      & li {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
        row-gap: 3px;
        color: rgba(255, 255, 255, 0.7);
        transition: color 0.3s ease 0s;
        & span:last-child {
          color: #ffffff;
        }
      }
    }
    @media (max-width: $lg) {
      order: -1;
    }
  }
  &__favorites {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding-left: 0;
    list-style: none;
    font-size: 14px;
    padding-bottom: 20px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.3);

    & li {
      color: rgba(255, 255, 255, 0.7);
      transition: color 0.3s ease 0s;
      cursor: pointer;
      &.active {
        color: #ffffff;
      }
      @media (any-hover: hover) {
        &:hover {
          color: #ffffff;
        }
      }
    }
  }
}
</style>
