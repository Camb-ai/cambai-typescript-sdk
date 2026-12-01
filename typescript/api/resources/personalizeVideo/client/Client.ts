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

    /**
     * @param {CambApi.PersonalizeVideoRequestPayload} request
     * @param {PersonalizeVideoClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link CambApi.UnprocessableEntityError}
     *
     * @example
     *     await client.personalizeVideo.createPersonalizeVideo({
     *         video_url: "https://example.com/explainer.mp4",
     *         prompt: "Explain this to ten-year-olds"
     *     })
     */
    public createPersonalizeVideo(
        request: CambApi.PersonalizeVideoRequestPayload,
        requestOptions?: PersonalizeVideoClient.RequestOptions,
    ): core.HttpResponsePromise<CambApi.OrchestratorPipelineCallResult> {
        return core.HttpResponsePromise.fromPromise(this.__createPersonalizeVideo(request, requestOptions));
    }

    private async __createPersonalizeVideo(
        request: CambApi.PersonalizeVideoRequestPayload,
        requestOptions?: PersonalizeVideoClient.RequestOptions,
    ): Promise<core.WithRawResponse<CambApi.OrchestratorPipelineCallResult>> {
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
                "personalize-video",
            ),
            method: "POST",
            headers: _headers,
            contentType: "application/json",
            queryParameters: requestOptions?.queryParams,
            requestType: "json",
            body: request,
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 300) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: _response.body as CambApi.OrchestratorPipelineCallResult,
                rawResponse: _response.rawResponse,
            };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/personalize-video");
    }

    /**
     * @param {CambApi.GetPersonalizeVideoStatusPersonalizeVideoTaskIdGetRequest} request
     * @param {PersonalizeVideoClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link CambApi.UnprocessableEntityError}
     *
     * @example
     *     await client.personalizeVideo.getPersonalizeVideoStatus({
     *         task_id: "task_id"
     *     })
     */
    public getPersonalizeVideoStatus(
        request: CambApi.GetPersonalizeVideoStatusPersonalizeVideoTaskIdGetRequest,
        requestOptions?: PersonalizeVideoClient.RequestOptions,
    ): core.HttpResponsePromise<CambApi.OrchestratorPipelineResult> {
        return core.HttpResponsePromise.fromPromise(this.__getPersonalizeVideoStatus(request, requestOptions));
    }

    private async __getPersonalizeVideoStatus(
        request: CambApi.GetPersonalizeVideoStatusPersonalizeVideoTaskIdGetRequest,
        requestOptions?: PersonalizeVideoClient.RequestOptions,
    ): Promise<core.WithRawResponse<CambApi.OrchestratorPipelineResult>> {
        const { task_id: taskId } = request;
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
                `personalize-video/${core.url.encodePathParam(taskId)}`,
            ),
            method: "GET",
            headers: _headers,
            queryParameters: requestOptions?.queryParams,
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 300) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: _response.body as CambApi.OrchestratorPipelineResult,
                rawResponse: _response.rawResponse,
            };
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

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "GET",
            `/personalize-video/${core.url.encodePathParam(taskId)}`,
        );
    }

    /**
     * @param {CambApi.GetPersonalizeVideoResultPersonalizeVideoResultRunIdGetRequest} request
     * @param {PersonalizeVideoClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link CambApi.UnprocessableEntityError}
     *
     * @example
     *     await client.personalizeVideo.getPersonalizeVideoResult({
     *         run_id: 1
     *     })
     */
    public getPersonalizeVideoResult(
        request: CambApi.GetPersonalizeVideoResultPersonalizeVideoResultRunIdGetRequest,
        requestOptions?: PersonalizeVideoClient.RequestOptions,
    ): core.HttpResponsePromise<CambApi.PersonalizeVideoResult> {
        return core.HttpResponsePromise.fromPromise(this.__getPersonalizeVideoResult(request, requestOptions));
    }

    private async __getPersonalizeVideoResult(
        request: CambApi.GetPersonalizeVideoResultPersonalizeVideoResultRunIdGetRequest,
        requestOptions?: PersonalizeVideoClient.RequestOptions,
    ): Promise<core.WithRawResponse<CambApi.PersonalizeVideoResult>> {
        const { run_id: runId } = request;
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
                `personalize-video-result/${core.url.encodePathParam(runId)}`,
            ),
            method: "GET",
            headers: _headers,
            queryParameters: requestOptions?.queryParams,
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 300) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: _response.body as CambApi.PersonalizeVideoResult,
                rawResponse: _response.rawResponse,
            };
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

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "GET",
            `/personalize-video-result/${core.url.encodePathParam(runId)}`,
        );
    }

    /**
     * @param {CambApi.ListPersonalizeVideoRunsPersonalizeVideoRunsGetRequest} request
     * @param {PersonalizeVideoClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link CambApi.UnprocessableEntityError}
     *
     * @example
     *     await client.personalizeVideo.listPersonalizeVideoRuns()
     */
    public listPersonalizeVideoRuns(
        request: CambApi.ListPersonalizeVideoRunsPersonalizeVideoRunsGetRequest = {},
        requestOptions?: PersonalizeVideoClient.RequestOptions,
    ): core.HttpResponsePromise<CambApi.PersonalizeVideoRunsOut> {
        return core.HttpResponsePromise.fromPromise(this.__listPersonalizeVideoRuns(request, requestOptions));
    }

    private async __listPersonalizeVideoRuns(
        request: CambApi.ListPersonalizeVideoRunsPersonalizeVideoRunsGetRequest = {},
        requestOptions?: PersonalizeVideoClient.RequestOptions,
    ): Promise<core.WithRawResponse<CambApi.PersonalizeVideoRunsOut>> {
        const { limit, offset } = request;
        const _queryParams: Record<string, string | string[] | object | object[] | null> = {};
        if (limit !== undefined) {
            _queryParams.limit = limit?.toString() ?? null;
        }

        if (offset !== undefined) {
            _queryParams.offset = offset?.toString() ?? null;
        }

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
                "personalize-video-runs",
            ),
            method: "GET",
            headers: _headers,
            queryParameters: { ..._queryParams, ...requestOptions?.queryParams },
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 300) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: _response.body as CambApi.PersonalizeVideoRunsOut,
                rawResponse: _response.rawResponse,
            };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/personalize-video-runs");
    }

    /**
     * @param {CambApi.CreatePersonalizeVideoSharePersonalizeVideoShareRunIdPostRequest} request
     * @param {PersonalizeVideoClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link CambApi.UnprocessableEntityError}
     *
     * @example
     *     await client.personalizeVideo.createPersonalizeVideoShare({
     *         run_id: 1
     *     })
     */
    public createPersonalizeVideoShare(
        request: CambApi.CreatePersonalizeVideoSharePersonalizeVideoShareRunIdPostRequest,
        requestOptions?: PersonalizeVideoClient.RequestOptions,
    ): core.HttpResponsePromise<CambApi.PersonalizeVideoShareOut> {
        return core.HttpResponsePromise.fromPromise(this.__createPersonalizeVideoShare(request, requestOptions));
    }

    private async __createPersonalizeVideoShare(
        request: CambApi.CreatePersonalizeVideoSharePersonalizeVideoShareRunIdPostRequest,
        requestOptions?: PersonalizeVideoClient.RequestOptions,
    ): Promise<core.WithRawResponse<CambApi.PersonalizeVideoShareOut>> {
        const { run_id: runId } = request;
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
                `personalize-video-share/${core.url.encodePathParam(runId)}`,
            ),
            method: "POST",
            headers: _headers,
            queryParameters: requestOptions?.queryParams,
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 300) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: _response.body as CambApi.PersonalizeVideoShareOut,
                rawResponse: _response.rawResponse,
            };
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

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "POST",
            `/personalize-video-share/${core.url.encodePathParam(runId)}`,
        );
    }
}
