<template>
    <nav class="nav">
        <h2 class="nav__title">Navigation</h2>

        <ul class="nav__list list-reset">
            <li class="nav__item">
                <NuxtLink to="/">
                    Enties
                </NuxtLink>
            </li>

            <li class="nav__item">
                <NuxtLink to="/settings">
                    Settings
                </NuxtLink>
            </li>
        </ul>
    </nav>
</template>

<style lang="scss" scoped>
    .nav {
        padding: 20px;

        &__title {
            margin-block-start: 0;
            margin-block-end: 20px;
            color: white;
        }

        &__list {
            display: flex;
            flex-direction: column;
            gap: 20px;
        }

        &__item {
            a {
                color: chartreuse;
            }
        }
    }
</style>