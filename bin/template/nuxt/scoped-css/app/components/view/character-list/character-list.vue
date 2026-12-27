<script setup lang="ts">
import type { APIView } from "~/features/harry-potter";

const { characterList } = defineProps<{ characterList: APIView[] }>();
</script>

<template>
    <div class="grid-box">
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
