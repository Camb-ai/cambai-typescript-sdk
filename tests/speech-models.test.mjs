import assert from "node:assert/strict";
import test from "node:test";
import { CambApi, CambClient } from "../dist/index.js";

const { SpeechModel, Language } = CambApi.CreateStreamTtsRequestPayload;

function mockJsonClient(responseBody) {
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

function mockBinaryClient() {
    const requests = [];
    const client = new CambClient({
        apiKey: "test-key",
        fetch: async (url, init) => {
            requests.push({ url: String(url), init });
            return new Response(new Uint8Array([1, 2, 3]), {
                status: 200,
                headers: { "content-type": "audio/wav" },
            });
        },
    });
    return { client, requests };
}

test("SpeechModel exposes all canonical backend-accepted models in order", () => {
    const expectedActiveAndDeprecated = [
        ["MarsXInstruct", "mars-x-instruct"],
        ["Mars81Flash", "mars-8.1-flash"],
        ["Mars81Pro", "mars-8.1-pro"],
        ["MarsXBInstruct", "mars-x.b-instruct"],
        ["Mars81", "mars-81"],
        ["MarsOmni", "mars-omni"],
        ["MarsPro", "mars-pro"],
        ["MarsInstruct", "mars-instruct"],
        ["MarsFlash", "mars-flash"],
    ];

    for (const [key, value] of expectedActiveAndDeprecated) {
        assert.equal(SpeechModel[key], value);
    }

    // Canonical order: active public models first (MarsXInstruct on top), secondary/gated next,
    // deprecated MarsPro, MarsInstruct, and MarsFlash after, and legacy 422 keys at the very end.
    const entries = Object.entries(SpeechModel);
    assert.deepEqual(entries.slice(0, expectedActiveAndDeprecated.length), expectedActiveAndDeprecated);
    assert.deepEqual(
        entries.slice(expectedActiveAndDeprecated.length),
        [
            ["Auto", "auto"],
            ["Mars8", "mars-8"],
            ["Mars8Flash", "mars-8-flash"],
            ["Mars8Instruct", "mars-8-instruct"],
            ["Mars7", "mars-7"],
            ["Mars6", "mars-6"],
        ],
    );
});

test("SpeechModel excludes beta and reader variants", () => {
    const keys = Object.keys(SpeechModel);
    const values = Object.values(SpeechModel);
    assert.equal(keys.some((k) => /beta|reader/i.test(k)), false);
    assert.equal(values.some((v) => /beta|reader/i.test(v)), false);
    assert.equal(values.includes("mars-81-flash"), false);
});

for (const speechModel of [
    SpeechModel.MarsXInstruct,
    SpeechModel.Mars81Flash,
    SpeechModel.Mars81Pro,
    SpeechModel.MarsXBInstruct,
    SpeechModel.Mars81,
    SpeechModel.MarsOmni,
    SpeechModel.MarsPro,
    SpeechModel.MarsInstruct,
    SpeechModel.MarsFlash,
]) {
    test(`textToSpeech.tts serializes speech_model=${speechModel}`, async () => {
        const { client, requests } = mockBinaryClient();
        await client.textToSpeech.tts({
            text: "Hello from Camb AI",
            voice_id: 20303,
            language: Language.EnUs,
            speech_model: speechModel,
        });
        assert.equal(requests.length, 1);
        assert.equal(requests[0].init.method, "POST");
        assert.ok(requests[0].url.endsWith("/tts-stream"));
        const body = JSON.parse(requests[0].init.body);
        assert.equal(body.speech_model, speechModel);
    });
}

test("textToSpeech.tts omits speech_model when undefined or omitted", async () => {
    for (const extra of [{}, { speech_model: undefined }]) {
        const { client, requests } = mockBinaryClient();
        await client.textToSpeech.tts({
            text: "Hello from Camb AI",
            voice_id: 20303,
            language: Language.EnUs,
            ...extra,
        });
        assert.equal(requests.length, 1);
        const body = JSON.parse(requests[0].init.body);
        assert.equal("speech_model" in body, false);
    }
});

const dubBase = {
    video_url: "https://example.com/video.mp4",
    source_language: CambApi.Languages.EN_US,
    target_languages: [CambApi.Languages.ES_ES],
};

for (const raw of [false, true]) {
    test(`dub.endToEndDubbing (${raw ? "raw" : "normal"}): omits speech_model when omitted or undefined`, async () => {
        for (const extra of [{}, { speech_model: undefined }]) {
            const { client, requests } = mockJsonClient({ task_id: "task-1" });
            const pending = client.dub.endToEndDubbing({ ...dubBase, ...extra });
            const result = raw ? (await pending.withRawResponse()).data : await pending;
            assert.equal(result.task_id, "task-1");
            assert.equal(requests.length, 1);
            assert.equal(requests[0].init.method, "POST");
            assert.ok(requests[0].url.endsWith("/dub"));
            const body = JSON.parse(requests[0].init.body);
            assert.equal("speech_model" in body, false);
        }
    });

    test(`dub.endToEndDubbing (${raw ? "raw" : "normal"}): sends speech_model in standard mode`, async () => {
        const { client, requests } = mockJsonClient({ task_id: "task-2" });
        const pending = client.dub.endToEndDubbing({
            ...dubBase,
            speech_model: SpeechModel.Mars81Flash,
        });
        const result = raw ? (await pending.withRawResponse()).data : await pending;
        assert.equal(result.task_id, "task-2");
        assert.equal(requests.length, 1);
        const body = JSON.parse(requests[0].init.body);
        assert.equal(body.speech_model, "mars-8.1-flash");
    });

    test(`dub.endToEndDubbing (${raw ? "raw" : "normal"}): sends speech_model in agentic mode`, async () => {
        const { client, requests } = mockJsonClient({ task_id: "agent_00000000-0000-0000-0000-000000000001" });
        const pending = client.dub.endToEndDubbing({
            ...dubBase,
            mode: "agentic",
            prompt: "Keep the tone formal.",
            speech_model: SpeechModel.MarsXInstruct,
        });
        const result = raw ? (await pending.withRawResponse()).data : await pending;
        assert.equal(result.task_id, "agent_00000000-0000-0000-0000-000000000001");
        assert.equal(requests.length, 1);
        const body = JSON.parse(requests[0].init.body);
        assert.equal(body.mode, "agentic");
        assert.equal(body.prompt, "Keep the tone formal.");
        assert.equal(body.speech_model, "mars-x-instruct");
    });
}
