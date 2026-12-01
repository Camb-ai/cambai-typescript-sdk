import type { BaseClientOptions, BaseRequestOptions } from "../../../../BaseClient.js";
import { type NormalizedClientOptionsWithAuth, normalizeClientOptionsWithAuth } from "../../../../BaseClient.js";
import { mergeHeaders } from "../../../../core/headers.js";
import * as core from "../../../../core/index.js";
import * as environments from "../../../../environments.js";
import { handleNonStatusCodeError } from "../../../../errors/handleNonStatusCodeError.js";
import * as errors from "../../../../errors/index.js";
import * as CambApi from "../../../index.js";

export declare namespace PersonalizeVideoClient {
    export type Options = BaseClientOptions;

    export interface RequestOptions extends BaseRequestOptions {}
}

export class PersonalizeVideoClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<PersonalizeVideoClient.Options>;

    constructor(options: PersonalizeVideoClient.Options) {
        this._options = normalizeClientOptionsWithAuth(options);
    }

    public createPersonalizeVideo(
        request: CambApi.PersonalizeVideoRequestPayload,
        requestOptions?: PersonalizeVideoClient.RequestOptions,
    ): core.HttpResponsePromise<CambApi.OrchestratorPipelineCallResult> {
        return core.HttpResponsePromise.fromPromise(
            this.__request("personalize-video", "POST", request, requestOptions),
        );
    }

    public getPersonalizeVideoStatus(
        request: CambApi.GetPersonalizeVideoStatusPersonalizeVideoTaskIdGetRequest,
        requestOptions?: PersonalizeVideoClient.RequestOptions,
    ): core.HttpResponsePromise<CambApi.OrchestratorPipelineResult> {
        return core.HttpResponsePromise.fromPromise(
            this.__request(`personalize-video/${core.url.encodePathParam(request.task_id)}`, "GET", undefined, requestOptions),
        );
    }

    public getPersonalizeVideoResult(
        request: CambApi.GetPersonalizeVideoResultPersonalizeVideoResultRunIdGetRequest,
        requestOptions?: PersonalizeVideoClient.RequestOptions,
    ): core.HttpResponsePromise<CambApi.PersonalizeVideoResult> {
        return core.HttpResponsePromise.fromPromise(
            this.__request(
                `personalize-video-result/${core.url.encodePathParam(request.run_id)}`,
                "GET",
                undefined,
                requestOptions,
            ),
        );
    }

    public listPersonalizeVideoRuns(
        request: CambApi.ListPersonalizeVideoRunsPersonalizeVideoRunsGetRequest = {},
        requestOptions?: PersonalizeVideoClient.RequestOptions,
    ): core.HttpResponsePromise<CambApi.PersonalizeVideoRunsOut> {
        const query: Record<string, string> = {};
        if (request.limit !== undefined) query.limit = request.limit.toString();
        if (request.offset !== undefined) query.offset = request.offset.toString();
        return core.HttpResponsePromise.fromPromise(
            this.__request("personalize-video-runs", "GET", undefined, requestOptions, query),
        );
    }

    public createPersonalizeVideoShare(
        request: CambApi.CreatePersonalizeVideoSharePersonalizeVideoShareRunIdPostRequest,
        requestOptions?: PersonalizeVideoClient.RequestOptions,
    ): core.HttpResponsePromise<CambApi.PersonalizeVideoShareOut> {
        return core.HttpResponsePromise.fromPromise(
            this.__request(
                `personalize-video-share/${core.url.encodePathParam(request.run_id)}`,
                "POST",
                undefined,
                requestOptions,
            ),
        );
    }

    private async __request<T>(
        path: string,
        method: "GET" | "POST",
        body: unknown,
        requestOptions?: PersonalizeVideoClient.RequestOptions,
        query: Record<string, string> = {},
    ): Promise<core.WithRawResponse<T>> {
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.CambApiEnvironment.Default,
                path,
            ),
            method,
            headers: _headers,
            ...(body === undefined ? {} : { contentType: "application/json", requestType: "json", body }),
            queryParameters: { ...query, ...requestOptions?.queryParams },
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 300) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: _response.body as T, rawResponse: _response.rawResponse };
        }
        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 422:
                    throw new CambApi.UnprocessableEntityError(
                        _response.error.body as CambApi.HttpValidationError,
                        _response.rawResponse,
                    );
                default:
                    throw new errors.CambApiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }
        return handleNonStatusCodeError(_response.error, _response.rawResponse, method, `/${path}`);
    }
}
