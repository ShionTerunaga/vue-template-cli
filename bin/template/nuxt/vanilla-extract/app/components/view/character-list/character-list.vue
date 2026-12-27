<script setup lang="ts">
import type { APIView } from "~/features/harry-potter";
import characterListStyle from "./harry-potter-characters.css";

const { characterList } = defineProps<{ characterList: APIView[] }>();
</script>

<template>
    <div :class="characterListStyle.gridBoxBaseStyles">
        <LayoutCard
            v-for="character in characterList"
            :key="character.id"
            :title="character.name"
            :src="character.image"
            :alt="character.name"
            :box-height="300"
            :src-width="150"
            :src-height="200"
        />
    </div>
</template>
