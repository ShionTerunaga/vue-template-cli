<script setup lang="ts">
import PokemonList from "~/screen/pokemon/pokemon-list.vue";
import { ja } from "~/shared/lang/ja";

const title = ja.app.pokemonDynamicFetch.title;
useHead({ title });
const { data, status, refresh } = await usePokemon("client");
</script>

<template>
    <PokemonList
        :title="title"
        :pokemon="data"
        :status="status"
        @retry="refresh()"
    />
</template>
