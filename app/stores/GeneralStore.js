import { defineStore } from "pinia";
import { ref } from "vue";

export const useGeneralStore = defineStore("generalStore", () => {
  const isNavExpanded = ref(true);

  const toggleNav = () => {
    isNavExpanded.value = !isNavExpanded.value;
  };

  return { isNavExpanded, toggleNav };
});
