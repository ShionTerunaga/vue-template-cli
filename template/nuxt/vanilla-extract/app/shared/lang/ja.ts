export const ja = {
    app: {
        home: {
            title: "Nuxt のデータ取得サンプル",
            description:
                "キャッシュ戦略と動的データ取得をこのテンプレートですぐ試せます。",
            toPokemonForceCache: "サーバーで10分間キャッシュする",
            toPokemonNoStore: "リクエストごとにサーバーで取得する",
            toCharacters: "人物一覧を useAsyncData で取得する",
            toPokemonDynamicFetch: "ブラウザで取得する"
        },
        pokemonForceCache: {
            title: "PokeAPI — サーバーキャッシュ（10分）"
        },
        pokemonNoStore: {
            title: "PokeAPI — リクエストごとの SSR"
        },
        pokemonDynamicFetch: {
            title: "PokeAPI — クライアント側で取得"
        }
    }
};
