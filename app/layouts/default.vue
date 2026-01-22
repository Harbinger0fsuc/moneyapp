<template>
    <Header />

    <main class="main">
        <aside class="main__sidebar" :class="{ 'is-expanded': generalStore.isNavExpanded }">
            <Nav />
        </aside>

        <section class="main__section">
            <slot />
        </section>
    </main>
</template>

<script setup>
import { useGeneralStore } from '../stores/GeneralStore';

const generalStore = useGeneralStore();
</script>

<style lang="scss" scoped>
.main {
    --sidebarWidth: 0;

    display: grid;
    grid-template-columns: var(--sidebarWidth, 0) 1fr;
    transition: grid-template-columns linear 0.3s;
    flex: 1;

    &:has(.main__sidebar.is-expanded) {
        --sidebarWidth: 25%;
    }

    @media screen and (max-width: 850px) {
        grid-template-columns: initial;
        flex: initial;
    }

    &__sidebar {
        display: grid;
        background-color: #25615E;
        overflow: hidden;
        grid-template-rows: 1fr;

        @media screen and (max-width: 850px) {
            grid-template-rows: 0fr;
            transition: grid-template-rows linear 0.3s;
        }

        .nav {
            @media screen and (max-width: 850px) {
                min-height: 0;
                overflow: hidden;
                padding-block-start: 0;
                padding-block-end: 0;
                transition: padding linear 0.3s;
            }
        }

        &.is-expanded {
            @media screen and (max-width: 850px) {
                grid-template-rows: 1fr;

                nav {
                    padding-block-start: 20px;
                    padding-block-end: 20px;
                }
            }
        }
    }

    &__section {
        display: flex;
        flex-direction: column;
        flex: 1;

        &>* {
            flex: 1;
        }
    }
}
</style>