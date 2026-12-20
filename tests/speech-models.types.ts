import { CambApi, CambClient } from "../dist/index.js";

const { SpeechModel, Language } = CambApi.CreateStreamTtsRequestPayload;

const validTtsModels: CambApi.CreateStreamTtsRequestPayload.SpeechModel[] = [
    SpeechModel.Mars81Flash,
    SpeechModel.Mars81Pro,
    SpeechModel.MarsXInstruct,
    SpeechModel.MarsPro,
    SpeechModel.MarsXBInstruct,
    SpeechModel.Mars81,
    SpeechModel.MarsOmni,
    SpeechModel.MarsInstruct,
    SpeechModel.MarsFlash,
    "mars-8.1-flash",
    "mars-8.1-pro",
    "mars-x-instruct",
    "mars-pro",
    "mars-x.b-instruct",
    "mars-81",
    "mars-omni",
    "mars-instruct",
    "mars-flash",
];

type AssertNever<T extends never> = T;
type _noBetaModelValues = AssertNever<
    Extract<CambApi.CreateStreamTtsRequestPayload.SpeechModel, `${string}beta${string}`>
>;
type _noReaderModelValues = AssertNever<
    Extract<CambApi.CreateStreamTtsRequestPayload.SpeechModel, `${string}reader${string}`>
>;
type _noBetaModelKeys = AssertNever<Extract<keyof typeof SpeechModel, `${string}Beta${string}`>>;
type _noReaderModelKeys = AssertNever<Extract<keyof typeof SpeechModel, `${string}Reader${string}`>>;
type _noDotless81Flash = AssertNever<Extract<CambApi.CreateStreamTtsRequestPayload.SpeechModel, "mars-81-flash">>;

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
    speech_model: SpeechModel.Mars81Flash,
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
