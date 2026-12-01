import assert from "node:assert/strict";
import test from "node:test";
import { CambApi, CambClient } from "../dist/index.js";

const VIDEO = "https://example.com/explainer.mp4";
const PROMPT = "Explain this to ten-year-olds";
const RESULT = {
    status: "completed",
    video_url: "https://signed/video.mp4",
    audio_url: "https://signed/audio.wav",
    original_video_url: "https://signed/original.mp4",
};

function mockClient(status = 200, responseBody = { task_id: "task-1" }) {
    const requests = [];
    const client = new CambClient({
        apiKey: "test-key",
        fetch: async (url, init) => {
            requests.push({ url: String(url), init, body: init.body ? JSON.parse(init.body) : undefined });
            return new Response(JSON.stringify(responseBody), {
                status,
                headers: { "content-type": "application/json" },
            });
        },
    });
    return { client, requests };
}

test("create sends only the given fields with the api key", async () => {
    const { client, requests } = mockClient();
    const created = await client.personalizeVideo.createPersonalizeVideo({ video_url: VIDEO, prompt: PROMPT });
    assert.equal(created.task_id, "task-1");
    assert.equal(requests.length, 1);
    assert.equal(requests[0].init.method, "POST");
    assert.ok(requests[0].url.endsWith("/personalize-video"));
    assert.deepEqual(requests[0].body, { video_url: VIDEO, prompt: PROMPT });
    assert.equal(new Headers(requests[0].init.headers).get("x-api-key"), "test-key");
});

test("create sends a file_id upload", async () => {
    const { client, requests } = mockClient();
    await client.personalizeVideo.createPersonalizeVideo({ file_id: "f-1", prompt: PROMPT });
    assert.deepEqual(requests[0].body, { file_id: "f-1", prompt: PROMPT });
});

test("create forwards the optional fields", async () => {
    const { client, requests } = mockClient();
    await client.personalizeVideo.createPersonalizeVideo({
        video_url: VIDEO,
        prompt: PROMPT,
        keep_music: false,
        project_name: "Kids cut",
        folder_id: 7,
    });
    assert.deepEqual(requests[0].body, {
        video_url: VIDEO,
        prompt: PROMPT,
        keep_music: false,
        project_name: "Kids cut",
        folder_id: 7,
    });
});

test("status and result hit their paths", async () => {
    const status = mockClient(200, { status: "SUCCESS", run_id: 42 });
    const polled = await status.client.personalizeVideo.getPersonalizeVideoStatus({ task_id: "task 1" });
    assert.equal(status.requests[0].init.method, "GET");
    assert.ok(status.requests[0].url.endsWith("/personalize-video/task%201"));
    assert.deepEqual(polled, { status: "SUCCESS", run_id: 42 });

    const result = mockClient(200, RESULT);
    const fetched = await result.client.personalizeVideo.getPersonalizeVideoResult({ run_id: 42 });
    assert.ok(result.requests[0].url.endsWith("/personalize-video-result/42"));
    assert.equal(result.requests[0].init.body, undefined);
    assert.deepEqual(fetched, RESULT);
});

test("validation errors raise UnprocessableEntityError", async () => {
    const { client } = mockClient(422, {
        detail: [{ loc: ["body", "prompt"], msg: "too short", type: "value_error" }],
    });
    await assert.rejects(
        client.personalizeVideo.createPersonalizeVideo({ video_url: VIDEO, prompt: "" }),
        CambApi.UnprocessableEntityError,
    );
});

test("list sends only the given query parameters", async () => {
    const { client, requests } = mockClient(200, {
        runs: [{ run_id: 1, title: "Kids cut", status: "completed", progress_pct: 100, stage: "completed" }],
    });
    const { runs } = await client.personalizeVideo.listPersonalizeVideoRuns({ limit: 5 });
    assert.equal(requests[0].init.method, "GET");
    assert.ok(requests[0].url.endsWith("/personalize-video-runs?limit=5"));
    assert.equal(runs[0].run_id, 1);

    const all = mockClient(200, { runs: [] });
    await all.client.personalizeVideo.listPersonalizeVideoRuns();
    assert.ok(all.requests[0].url.endsWith("/personalize-video-runs"));
});

test("share posts to the run", async () => {
    const { client, requests } = mockClient(200, {
        share_token: "abcd1234",
        share_url: "https://client.camb.ai/share/abcd1234",
    });
    const share = await client.personalizeVideo.createPersonalizeVideoShare({ run_id: 42 });
    assert.equal(requests[0].init.method, "POST");
    assert.ok(requests[0].url.endsWith("/personalize-video-share/42"));
    assert.equal(requests[0].init.body, undefined);
    assert.equal(share.share_url, "https://client.camb.ai/share/abcd1234");
});

test("raw responses expose the http response", async () => {
    const { client } = mockClient(200, RESULT);
    const raw = await client.personalizeVideo.getPersonalizeVideoResult({ run_id: 42 }).withRawResponse();
    assert.equal(raw.rawResponse.status, 200);
    assert.equal(raw.data.audio_url, RESULT.audio_url);
});
