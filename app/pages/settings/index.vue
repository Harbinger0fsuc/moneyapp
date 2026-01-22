<template>
    <div class="settings">
        <h1 class="settings__title">Some basic settings</h1>

        <div>
            <label for="currency">Currency:</label>
            <select name="currency" id="currency" v-model="currency" @change="handleChangeCurrency">
                <option value="$" selected="">$</option>
                <option value="€">€</option>
                <option value="₴">₴</option>
            </select>
        </div>
    </div>
</template>

<script setup>
import { useEntriesStore } from '../../stores/EntriesStore';

const entriesStore = useEntriesStore();
const currency = ref(entriesStore.currency);

const handleChangeCurrency = (e) => {
    currency.value = e.target.value;

    entriesStore.changeCurrency(currency.value)
}
</script>

<style lang="scss" scoped>
.settings {
    padding: 50px;

    @media screen and (max-width: 850px) {
        padding: 20px;
    }
}
</style>