<script setup lang="ts">
import { isSome, isNone, type Option } from "ts-utility-kit/option";
import type { APIView } from "~/features/harry-potter";
import type { FetcherError } from "~/shared/error/fetcher";
import { Error } from "~/components/layout";
import characterListStyle from "./harry-potter-characters.css";
import { Card } from "~/components/layout";

const { characterList, isLoading, error, title } = defineProps<{
    characterList: Option<Array<APIView>>;
    isLoading: boolean;
    error: Option<FetcherError>;
    title: string;
}>();
</script>

<template>
    <main>
        <h1 :class="characterListStyle.titleStyles">{{ title }}</h1>

        <Error v-if="isSome(error)" :error-message="error.value.message" />
        <p v-else-if="isLoading">loading...</p>
        <Error
            v-else-if="isNone(characterList)"
            error-message="データがありません"
        />
        <div v-else :class="characterListStyle.gridBoxBaseStyles">
            <Card
                v-for="character in characterList.value"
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
