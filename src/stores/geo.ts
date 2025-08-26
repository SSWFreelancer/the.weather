import { defineStore } from "pinia";

export const useGeoStore = defineStore("geo", {
  state: () => ({
    point: null as any | null,
    area: null as any | null,
  }),
  actions: {
    setPoint(point: Object) {
      this.point = point;
    },
    setArea(area: Object) {
      this.area = area;
    },
  },
});
