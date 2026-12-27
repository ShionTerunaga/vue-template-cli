<script setup lang="ts">
import { useGetCharacters } from "~/features/harry-potter";
import { CharacterList } from "~/components/view";

const title = "ハリー・ポッターの登場人物";
useHead({ title });
const { data, status, error, refresh } = await useGetCharacters();
</script>

<template>
    <main>
        <NuxtLink to="/">ホームへ戻る</NuxtLink>
        <h1>{{ title }}</h1>
        <p v-if="status === 'pending'" role="status">読み込み中...</p>
        <div v-else-if="error" role="alert">
            {{ error.message }}
            <button type="button" @click="refresh()">再試行</button>
        </div>
        <CharacterList v-else-if="data?.length" :character-list="data" />
        <p v-else>データがありません。</p>
    </main>
</template>
