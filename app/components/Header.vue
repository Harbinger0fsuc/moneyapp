<template>
    <header class="header">
        <div class="container">
            <div class="header__inner">
                <button class="header__toggler btn-reset" @click="generalStore.toggleNav">
                    <Icon v-if="generalStore.isNavExpanded" name="mdi:close" style="color: white" size="24" />
                    <Icon v-else name="tabler:menu-2" style="color: white" size="24" />
                </button>
                <NuxtLink to="/" class="header__logo">Money app</NuxtLink>
            </div>
        </div>
    </header>
</template>

<script setup>
import { useGeneralStore } from '../stores/GeneralStore';

const generalStore = useGeneralStore();
</script>

<style lang="scss" scoped>
.header {
    background-color: #25615E;
    text-align: center;
    padding-block: 20px;
    border-bottom: 1px solid whitesmoke;

    &__inner {
        position: relative;
        padding-inline: 40px;
    }

    &__toggler {
        display: flex;
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
    }

    &__logo {
        color: white;
        text-decoration: none;
        font-weight: 700;
        font-size: 25px;
    }
}
</style>