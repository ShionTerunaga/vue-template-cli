import { fileURLToPath } from "node:url";
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";

const isStorybookEnabled = process.env.NUXT_STORYBOOK_ENABLED === "true";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default {
    components: [{ path: "~/app/components", extensions: ["vue"] }],
    devtools: {
        enabled: !isStorybookEnabled
    },
    storybook: {
        enabled: isStorybookEnabled
    },
    typescript: {
        appTsConfig: {
            include: ["../stories/**/*"]
        }
    },
    vite: {
        plugins: [vanillaExtractPlugin()],
        ssr: {
            // Nuxt imports unctx by package name and by absolute path.
            noExternal: ["unctx"]
        },
        resolve: {
            alias: {
                "@": fileURLToPath(new URL("./app", import.meta.url))
            }
        }
    },

    runtimeConfig: {
        public: {
            NUXT_PUBLIC_API_KEY: process.env.NUXT_PUBLIC_API_KEY,
            NUXT_PUBLIC_POKEMON_API_URL: process.env.NUXT_PUBLIC_POKEMON_API_URL
        }
    },

    modules: [
        "@nuxt/image",
        ...(isStorybookEnabled ? ["@nuxtjs/storybook"] : [])
    ]
};
