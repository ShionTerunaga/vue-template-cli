<script setup lang="ts">
const { errorMessage } = defineProps<{
    errorMessage: string;
}>();
</script>

<template>
    <p>Error:{{ errorMessage }}</p>
</template>
