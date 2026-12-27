<script setup lang="ts">
import Card from "@/components/layout/card/card.vue";
import { useGetPokemon } from "@/features/pokemon";
import { isNone, isSome } from "ts-utility-kit/option";

const { pokemon, isLoading, error, refresh } = useGetPokemon();
</script>

<template>
    <main>
        <RouterLink to="/">ホームへ戻る</RouterLink>
        <h1>Pokémon</h1>
        <p v-if="isLoading" role="status">読み込み中...</p>
        <div v-else-if="isSome(error)" role="alert">
            {{ error.value.message }}
            <button type="button" @click="refresh">再試行</button>
        </div>
        <p v-else-if="isNone(pokemon) || !pokemon.value.length">
            データがありません。
        </p>
        <div v-else class="grid-box">
            <Card
                v-for="item in pokemon.value"
                :key="item.id"
                :title="item.name"
                :src="item.image"
                :alt="item.name"
                :box-height="250"
                :src-width="150"
                :src-height="150"
            />
        </div>
    </main>
</template>

<style scoped>
h1 {
    text-align: center;
}

.grid-box {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 24px;
    justify-items: center;
}
</style>
