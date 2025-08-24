import { ApiResult } from "./ApiResult";

export type ApiResponse = {
    response_code: number;
    results: ApiResult[];
};