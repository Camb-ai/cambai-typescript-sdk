import assert from "node:assert/strict";
import test from "node:test";
import { CambApi, CambClient } from "../dist/index.js";

const base = {
    video_url: "https://example.com/video.mp4",
    source_language: CambApi.Languages.EN_US,
    target_languages: [54],
};
const taskId = "agent_00000000-0000-0000-0000-000000000001";

function mockClient(responseBody) {
    const requests = [];
    const client = new CambClient({
        apiKey: "test-key",
        fetch: async (url, init) => {
            requests.push({ url: String(url), init });
            return new Response(JSON.stringify(responseBody), {
                status: 200,
                headers: { "content-type": "application/json" },
            });
        },
    });
    return { client, requests };
}

for (const raw of [false, true]) {
    for (const [name, options] of Object.entries({
        omitted: {},
        undefined: { mode: undefined, prompt: undefined },
        standard: { mode: "standard" },
        agentic: { mode: "agentic", prompt: "Keep the tone formal." },
        empty: { prompt: "" },
    })) {
        test(`${raw ? "raw" : "normal"} response: ${name} agentic options`, async () => {
            const { client, requests } = mockClient({ task_id: taskId });
            const pending = client.dub.endToEndDubbing({ ...base, ...options });
            const result = raw ? (await pending.withRawResponse()).data : await pending;
            assert.equal(result.task_id, taskId);
            assert.equal(requests.length, 1);
            assert.equal(requests[0].init.method, "POST");
            assert.ok(requests[0].url.endsWith("/dub"));
            assert.deepEqual(JSON.parse(requests[0].init.body), JSON.parse(JSON.stringify({ ...base, ...options })));
        });
    }

    for (const status of ["PENDING", "SUCCESS", "ERROR"]) {
        for (const message of ["legacy message", { side: "agent", detail: "stopped without output", agent: { runs: [] } }]) {
            test(`${raw ? "raw" : "normal"} response: poll agent task ${status} with ${typeof message} message`, async () => {
                const response = { status, run_id: 123, message };
                const { client, requests } = mockClient(response);
                const pending = client.dub.getEndToEndDubbingStatus({ task_id: taskId });
                const result = raw ? (await pending.withRawResponse()).data : await pending;
                assert.deepEqual(result, response);
                assert.equal(requests.length, 1);
                assert.equal(requests[0].init.method, "GET");
                assert.ok(requests[0].url.endsWith(`/dub/${taskId}`));
            });
        }
    }
}
