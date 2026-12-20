import { CambApi, CambClient } from "../dist/index.js";

const { SpeechModel, Language } = CambApi.CreateStreamTtsRequestPayload;

const validTtsModels: CambApi.CreateStreamTtsRequestPayload.SpeechModel[] = [
    SpeechModel.Mars81FlashBeta,
    SpeechModel.Mars81ProBeta,
    SpeechModel.MarsXInstruct,
    SpeechModel.Mars81FlashReader,
    SpeechModel.MarsPro,
    SpeechModel.MarsInstruct,
    SpeechModel.MarsXBInstruct,
    SpeechModel.Mars81Flash,
    SpeechModel.Mars81,
    SpeechModel.MarsOmni,
    SpeechModel.MarsFlash,
    "mars-8.1-flash-beta",
    "mars-8.1-pro-beta",
    "mars-x-instruct",
    "mars-8.1-flash-reader",
    "mars-pro",
    "mars-instruct",
    "mars-x.b-instruct",
    "mars-81-flash",
    "mars-81",
    "mars-omni",
    "mars-flash",
];

const ttsRequest: CambApi.CreateStreamTtsRequestPayload = {
    text: "Hello from Camb AI",
    voice_id: 20303,
    language: Language.EnUs,
    speech_model: validTtsModels[0],
};

const invalidTtsRequest: CambApi.CreateStreamTtsRequestPayload = {
    text: "Hello",
    voice_id: 20303,
    language: Language.EnUs,
    // @ts-expect-error Unsupported speech_model literal must be rejected.
    speech_model: "mars-99-unknown",
};

const dubWithModel: CambApi.EndToEndDubbingRequestPayload = {
    video_url: "https://example.com/video.mp4",
    source_language: CambApi.Languages.EN_US,
    target_languages: [CambApi.Languages.ES_ES],
    speech_model: SpeechModel.Mars81FlashBeta,
};

const agenticDubWithModel: CambApi.EndToEndDubbingRequestPayload = {
    ...dubWithModel,
    mode: "agentic",
    prompt: "Keep the tone formal.",
    speech_model: "mars-x-instruct",
};

const dubWithNullModel: CambApi.EndToEndDubbingRequestPayload = {
    ...dubWithModel,
    speech_model: null,
};

const invalidDubModel: CambApi.EndToEndDubbingRequestPayload = {
    ...dubWithModel,
    // @ts-expect-error Unsupported speech_model literal on dubbing request must be rejected.
    speech_model: "not-a-model",
};

function checkClient(client: CambClient) {
    client.textToSpeech.tts(ttsRequest);
    client.dub.endToEndDubbing(dubWithModel);
    client.dub.endToEndDubbing(dubWithModel).withRawResponse();
    client.dub.endToEndDubbing(agenticDubWithModel);
    client.dub.endToEndDubbing(dubWithNullModel);
}
