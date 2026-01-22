<template>
    <div class="homepage">
        <MoneyBallApp />

        <AddEntryForm />
    </div>
</template>

<style lang="scss" scoped>
.homepage {
    display: flex;
    flex-direction: column;
    padding: 50px;

    @media screen and (max-width: 850px) {
        padding: 20px;
    }

    .add-entry-form {
        margin-block-start: auto;
    }
}
</style>