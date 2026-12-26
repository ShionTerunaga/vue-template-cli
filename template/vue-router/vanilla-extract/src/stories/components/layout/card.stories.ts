import preview from "../../../../.storybook/preview";
import Card from "@/components/layout/card/card.vue";

const meta = preview.meta({
    title: "Components/Layout/Card",
    component: Card,
    args: {
        title: "Harry Potter",
        src: "https://images.dog.ceo/breeds/spaniel-irish/n02102973_3844.jpg",
        alt: "Sample image",
        boxHeight: 320,
        srcWidth: 240,
        srcHeight: 240
    }
});

export const Default = meta.story({});
