import { describe, expect, it } from "vitest";
import { fetcherErrors, httpErrors } from "@/shared/error/catalog";
import { resolveHttpError } from "@/shared/error/fetcher";

describe("resolveHttpError", () => {
    it.each(Object.entries(httpErrors))(
        "HTTP %s を対応するエラーに変換する",
        (code, error) => {
            expect(resolveHttpError(Number(code))).toEqual(error);
            expect(error.type).toBe("httpError");
        }
    );

    it("未登録のステータスは不明なエラーとして扱う", () => {
        expect(resolveHttpError(0)).toEqual(fetcherErrors.unknown);
    });
});

describe("エラー定義", () => {
    const errors = [
        ...Object.values(httpErrors),
        ...Object.values(fetcherErrors)
    ];

    it("アプリ内のエラーコードが重複しない", () => {
        expect(new Set(errors.map((error) => error.status)).size).toBe(
            errors.length
        );
    });

    it.each(errors)("コード $status のメッセージが空でない", (error) => {
        expect(error.message.trim()).not.toBe("");
    });
});
