import { defineMain } from "@storybook/vue3-vite/node";
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import { mergeConfig } from "vite";

export default defineMain({
    stories: ["../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
    addons: [],
    framework: {
        name: "@storybook/vue3-vite",
        options: {}
    },
    viteFinal: async (config) =>
        mergeConfig(config, {
            plugins: [vanillaExtractPlugin()]
        })
});
