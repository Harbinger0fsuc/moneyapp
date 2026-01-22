<template>
    <form class="add-entry-form" @submit.prevent="handleSubmit">
        <div class="add-entry-form__wrapper">
            <div class="add-entry-form__row">
                <input class="add-entry-form__input" type="text" name="title" v-model="entryTitle" placeholder="Name">
            </div>

            <div class="add-entry-form__row">
                <input class="add-entry-form__input" type="number" name="title" v-model="entryAmount"
                    placeholder="Amonunt">
            </div>

            <button type="submit" class="add-entry-form__btn">
                Add an entry
            </button>
        </div>
    </form>
</template>

<script setup>
import { v4 as uuidv4 } from 'uuid';
import { useEntriesStore } from '../stores/EntriesStore';

const entriesStore = useEntriesStore();

const entryTitle = ref("");
const entryAmount = ref("");

const handleSubmit = () => {
    if (!entryAmount.value || !entryTitle.value.trim()) {
        alert("Both fields must be filled");
        return;
    }

    const id = uuidv4();
    const title = entryTitle.value.trim();
    const amount = entryAmount.value.toString();

    const entry = {
        id,
        title,
        amount,
        isPaid: false,
        isDeleting: false,
        isUpdating: false,
    }

    entriesStore.addEntry(entry);
    entryTitle.value = "";
    entryAmount.value = "";
}
</script>

<style lang="scss" scoped>
.add-entry-form {
    margin: 0;
    padding: 0;

    &__wrapper {
        display: flex;
        gap: 20px;

        @media screen and (max-width: 850px) {
            flex-direction: column;
        }
    }

    &__row {
        flex: 1;
    }

    &__input {
        width: 100%;
        padding: 20px;
    }

    &__btn {
        flex-basis: 200px;
        padding: 15px;

        @media screen and (max-width: 850px) {
            flex-basis: auto;
        }
    }
}
</style>