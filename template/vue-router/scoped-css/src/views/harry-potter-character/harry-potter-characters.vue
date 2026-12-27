<script setup lang="ts">
import { useGetCharacters } from "@/features/harry-potter";
import { isNone, isSome } from "ts-utility-kit/option";
import { ja } from "../../shared/lang/ja";
import Card from "@/components/layout/card/card.vue";

const { isLoading, characters, error, refresh } = useGetCharacters();
</script>

<template>
    <main>
        <RouterLink to="/">ホームへ戻る</RouterLink>
        <h1 class="title">{{ ja.app.harryPotter.title }}</h1>

        <p v-if="isLoading" role="status">読み込み中...</p>
        <div v-else-if="isSome(error)" role="alert">
            {{ error.value.message }}
            <button type="button" @click="refresh">再試行</button>
        </div>
        <p v-else-if="isNone(characters) || !characters.value.length">
            データがありません。
        </p>
        <div v-else class="grid-box">
            <Card
                v-for="character in characters.value"
                :key="character.id"
                :title="character.name"
                :src="character.image"
                :alt="character.name"
                :box-height="300"
                :src-width="150"
                :src-height="200"
            />
        </div>
    </main>
</template>

<style scoped>
.grid-box {
    display: grid;
    justify-items: center;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
}

.title {
    font-size: 24px;
    text-align: center;
}
</style>
