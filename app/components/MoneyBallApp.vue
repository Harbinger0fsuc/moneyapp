<template>
    <article class="money-ball">
        <h2 class="money-ball__notification">Add an element and then tap left to delete it if need be.</h2>

        <h2 class="money-ball__notification">Click on an element's title to change it.</h2>

        <ul class="money-ball__list money-ball-list list-reset">
            <li class="money-ball-list__item" v-for="entry in entriesStore.entries" :key="entry.id"
                :class="{ 'is-negative': +entry.amount < 0 }"
                v-touch:swipe.left="() => entriesStore.setDeletingState(entry.id)">
                <div class="money-ball-list__wrapper">
                    <div class="money-ball-list__title">
                        <span v-if="!entry.isUpdating" @click="() => {
                            entry.isUpdating = true;
                        }">{{
                            entry.title
                        }}</span>
                        <div v-if="entry.isUpdating">
                            <form @submit.prevent="(e) => {
                                handleUpdateSubmit(e, entry.id);
                                entry.isUpdating = false;
                            }">
                                <input type="text" class="money-ball-list__input" :value="entry.title">

                                <button type="submit">
                                    <Icon name="tabler:refresh" style="color: black" />
                                </button>
                            </form>
                        </div>
                    </div>

                    <span class="money-ball-list__price">{{ entriesStore.currency }} {{ format(entry.amount) }}</span>
                </div>
                <div class="money-ball-list__removal" :class="{ 'is-active': entry.isDeleting }"
                    v-touch:swipe.right="() => entriesStore.setDeletingState(entry.id)">
                    <button class="money-ball-list__removebtn"
                        @click="handleDeleteEntry(entry.id, entry.title)">Remove</button>
                </div>
            </li>
            <li class="money-ball-list__item money-ball-list__item--unknown">
                <div class="money-ball-list__wrapper">
                    <span class="money-ball-list__title">Unknown</span>
                    <span class="money-ball-list__price">{{ entriesStore.currency }} 0.00</span>
                </div>
            </li>
        </ul>
    </article>

    <div class="money-ball__balance money-ball-balance">
        <span class="money-ball-balance__text">Balance:</span>

        <span class="money-ball-balance__itself" :class="{ 'is-negative': balance < 0 }">{{
            entriesStore.currency }} {{ format(balance) }}</span>
    </div>
</template>

<script setup>
import { useEntriesStore } from '../stores/EntriesStore';

const toast = useToast();
const entriesStore = useEntriesStore();

const { format } = new Intl.NumberFormat('en-US');

const balance = computed(() => {
    return entriesStore.entries?.reduce((acc, currVal) => acc + +currVal.amount, 0);
});

const handleDeleteEntry = (id, title) => {
    entriesStore.deleteEntry(id)
    toast.info({ title: "Entry removal", message: `The entry '${title}' was successfully deleted` })
}

const handleUpdateSubmit = (e, id) => {
    const changedTitle = e.target[0].value;

    if (changedTitle.trim().length === 0) {
        alert("Enter some value");
        return;
    }

    entriesStore.updateEntryTitle(id, changedTitle);
}
</script>

<style lang="scss" scoped>
.money-ball {
    $this: &;

    &__notification {
        color: #CC5500;
    }

    &-list {
        border: 1px solid lightgray;
        margin-bottom: 40px;
    }

    &-list__item {
        position: relative;
        border-bottom: 1px solid lightgray;
        overflow: hidden;

        &--unknown {

            #{$this}-list__title,
            #{$this}-list__price {
                color: gray;
            }
        }

        &.is-negative {

            #{$this}-list__title,
            #{$this}-list__price {
                color: #CC5500;
            }
        }
    }

    &-list__wrapper {
        display: flex;
        gap: 20px;
        justify-content: space-between;
        padding: 20px;
    }

    &-list__title,
    &-list__price {
        color: #097969;
        font-weight: 700;
        user-select: none;
    }

    &-list__price {
        pointer-events: none;
    }

    &-list__removal,
    &-list__removebtn {
        cursor: pointer;
    }

    &-list__removal {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        position: absolute;
        inset: 0;
        background-color: #CC5500;
        padding: 20px;
        font-weight: 700;
        transition: transform linear 0.3s;
        transform: translateX(100%);

        &.is-active {
            transform: translateX(0);
        }
    }

    &-balance {
        display: flex;
        gap: 20px;
        justify-content: space-between;
        align-items: center;
    }

    &-balance__text,
    &-balance__itself {
        font-weight: 700;
    }

    &-balance__text {
        font-size: 40px;
    }

    &-balance__itself {
        color: #097969;

        &.is-negative {
            color: #CC5500;
        }
    }
}
</style>