import { defineStore } from "pinia";
import { ref } from "vue";

export const useEntriesStore = defineStore("entriesStore", () => {
  const currency = ref("$");
  const entries = ref([]);

  const changeCurrency = (curr) => {
    currency.value = curr;
  };

  const addEntry = (entry) => {
    entries.value.push(entry);
  };

  const deleteEntry = (id) => {
    entries.value = entries.value.filter((entry) => entry.id !== id);
  };

  const updateEntryTitle = (id, title) => {
    const entryIndex = entries.value.findIndex((entry) => entry.id === id);

    if (entryIndex > -1) {
      entries.value[entryIndex].title = title;
    }
  };

  const setDeletingState = (id) => {
    const entryIndex = entries.value.findIndex((entry) => entry.id === id);

    if (entryIndex > -1) {
      entries.value[entryIndex].isDeleting =
        !entries.value[entryIndex].isDeleting;
    }
  };

  return {
    currency,
    changeCurrency,
    entries,
    addEntry,
    deleteEntry,
    setDeletingState,
    updateEntryTitle,
  };
});
