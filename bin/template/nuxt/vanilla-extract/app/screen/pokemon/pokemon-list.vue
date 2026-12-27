<script setup lang="ts">
import type { PokemonView } from "~~/shared/types/pokemon";
import pokemonStyle from "./pokemon.css";

const { title, pokemon, status } = defineProps<{
    title: string;
    pokemon: PokemonView[];
    status: "idle" | "pending" | "success" | "error";
}>();
defineEmits<{ retry: [] }>();
</script>

<template>
    <main>
        <NuxtLink to="/">ホームへ戻る</NuxtLink>
        <h1 :class="pokemonStyle.title">{{ title }}</h1>
        <p v-if="status === 'idle' || status === 'pending'" role="status">
            読み込み中...
        </p>
        <div v-else-if="status === 'error'" role="alert">
            データを取得できませんでした。
            <button type="button" @click="$emit('retry')">再試行</button>
        </div>
        <p v-else-if="!pokemon.length">ポケモンが見つかりません。</p>
        <div v-else :class="pokemonStyle.grid">
            <LayoutCard
                v-for="item in pokemon"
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
