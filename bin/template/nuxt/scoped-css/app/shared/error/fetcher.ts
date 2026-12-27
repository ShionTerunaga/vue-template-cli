import { fetcherErrors, httpErrors } from "./catalog";

export type HttpError = (typeof httpErrors)[keyof typeof httpErrors];
export type FetcherError =
    | HttpError
    | (typeof fetcherErrors)[keyof typeof fetcherErrors];

const errorsByStatus: Readonly<Partial<Record<number, HttpError>>> = httpErrors;

export function resolveHttpError(httpStatus: number): FetcherError {
    return errorsByStatus[httpStatus] ?? fetcherErrors.unknown;
}
