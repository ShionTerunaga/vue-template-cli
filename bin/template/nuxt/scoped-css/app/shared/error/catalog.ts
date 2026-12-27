type ErrorDefinition<T extends string> = {
    type: T;
    status: number;
    message: string;
};

// キーは HTTP レスポンスのステータス、status はアプリ内のエラーコード。
export const httpErrors = {
    400: { type: "httpError", status: 4001, message: "不正なリクエストです" },
    403: { type: "httpError", status: 4031, message: "権限がありません" },
    404: {
        type: "httpError",
        status: 4041,
        message: "APIのURLが見つかりません"
    },
    500: { type: "httpError", status: 5001, message: "サーバーエラーです" }
} as const satisfies Record<number, ErrorDefinition<"httpError">>;

export const fetcherErrors = {
    missingUrl: {
        type: "fetcherError",
        status: 4040,
        message: "APIのURLが設定されていません"
    },
    invalidSchema: {
        type: "fetcherError",
        status: 5000,
        message: "スキームエラーが発生しました"
    },
    parseFailed: {
        type: "fetcherError",
        status: 8000,
        message: "データのパースに失敗しました"
    },
    fetchFailed: {
        type: "fetcherError",
        status: 9000,
        message: "フェッチ関数でエラーが発生しました"
    },
    unknown: {
        type: "fetcherError",
        status: 9999,
        message: "不明なエラーが発生しました"
    }
} as const satisfies Record<string, ErrorDefinition<"fetcherError">>;
