import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: "/",
            name: "home",
            component: () => import("../views/home/HomeView.vue")
        },
        {
            path: "/pokemon",
            name: "pokemon",
            component: () => import("../views/pokemon/pokemon.vue")
        },
        {
            path: "/harry-potter",
            name: "harry-potter",
            component: () =>
                import("../views/harry-potter-character/harry-potter-characters.vue")
        },
        {
            path: "/:pathMatch(.*)*",
            name: "not-found",
            component: () => import("../views/NotFoundView.vue")
        }
    ]
});

export default router;
