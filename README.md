# Camb.ai TypeScript SDK

<div id="top" align="center">

![Banner](assets/banner5_720.jpg)

   <h3>
   <a href="https://camb.ai/"> Camb AI Website </a></h3>

[![npm version](https://img.shields.io/npm/v/@camb-ai/sdk.svg?style=flat-square)](https://www.npmjs.com/package/@camb-ai/sdk)
[![License](https://img.shields.io/npm/l/@camb-ai/sdk.svg?style=flat-square)](https://github.com/Camb-ai/cambai-node-sdk/blob/main/LICENSE)

</div>

The official TypeScript SDK for interacting with Camb AI's powerful voice and audio generation APIs. Create expressive speech, unique voices, and rich soundscapes with just a few lines of code. Works seamlessly in Node.js environments (18+).

## ✨ Features

- **Expressive Text-to-Speech**: Convert text into natural-sounding speech using MARS-X and MARS 8.1 models across a wide range of voices and languages.
- **End-to-End & Agentic Dubbing**: Dub your videos into multiple languages with voice cloning, custom SRT scripts, and prompt-directed agentic dubbing!
- **Generative Voices**: Create entirely new, unique voices from text prompts and descriptions.
- **Soundscapes from Text**: Generate ambient audio and sound effects from textual descriptions.
- **Transcripts & Subtitles**: Create async transcription/subtitle jobs and export TXT, SRT, or VTT results as raw data or files.
- **Live Transcription**: Stream microphone (browser or Node) or file audio over a WebSocket and receive cumulative interim transcripts, word-level timing, and typed events.
- **Realtime Speech-to-Speech Translation**: Stream speech over a WebSocket and receive the translation as live text and synthesized speech.
- **Image Translation**: Localize images and PDFs into any language, with fine-tuning for individual text regions.
- **Video Personalization**: Re-tell a video for a specific audience, re-voiced in the original speakers' voices.
- Access to voice cloning, translation, and more (refer to full API documentation).

## 📦 Installation

Install the SDK using npm (requires Node.js 18+):

```bash
npm install @camb-ai/sdk
```

## 🔑 Authentication & Accessing Clients

To use the Camb AI SDK, you'll need an API key. You can authenticate it by:

```javascript
import { CambClient } from "@camb-ai/sdk";

// Initialize the client
const client = new CambClient({ apiKey: "YOUR_CAMB_API_KEY" });
```

## 🚀 Getting Started: Examples

**NOTE**: For more examples and full ready to run files refer to the `examples/` directory.

### 1. Text-to-Speech (TTS)

Convert text into spoken audio using one of Camb AI's high-quality voices.

#### Supported Models & Sample Rates

| Model Name | Sample Rate | Locales | Description |
| :--------- | :---------- | :------ | :---------- |
| **`mars-x-instruct`** | **24 kHz** | **145** | **(Recommended for most expressive outputs)** Latest instruction-guided model supporting `user_instructions` and inline expressive tags for style, tone, and delivery control. |
| **`mars-8.1-flash`** | **48 kHz** | **314** | Recommended low-latency Flash model (fastest MARS 8.1; inline CMU phonemes & non-verbal tags). |
| **`mars-8.1-pro`** | **48 kHz** | **314** | High-fidelity Pro model with widest language and accent coverage (inline CMU phonemes & non-verbal tags). |
| **`mars-pro`** *(Deprecated)* | **48 kHz** | **33** | Deprecated — use `mars-8.1-pro` instead. Legacy MARS 8 model retained for backward compatibility (still the server default when `speech_model` is omitted). |
| **`mars-instruct`** *(Deprecated)* | **22.05 kHz** | **145** | Deprecated — use `mars-x-instruct` instead. Legacy MARS 8 instruct model retained for backward compatibility. |
| **`mars-flash`** *(Deprecated)* | **22.05 kHz** (up to 48 kHz) | **33** | Deprecated — use `mars-8.1-flash` instead. Legacy low-latency MARS 8 model retained for backward compatibility. |

#### TTS request options

`client.textToSpeech.tts(...)` accepts the core request fields plus optional controls for model behavior and output format:

| Option | Description |
| :----- | :---------- |
| `text` | Text to synthesize. Supports inline expressive tags on `mars-x-instruct` (and deprecated `mars-instruct`) and inline CMU English phonemes / non-verbal tags (`[laughter]`, `[sigh]`) on MARS 8.1 models. |
| `language` | BCP-47 locale such as `CambApi.CreateStreamTtsRequestPayload.Language.EnUs` (`"en-us"`). |
| `voice_id` | Voice profile ID from `client.voiceCloning.listVoices()`. |
| `speech_model` | Model to use: `mars-x-instruct` (recommended for most expressive outputs), `mars-8.1-flash` (recommended for low latency), or `mars-8.1-pro`. Legacy `mars-pro` (still the server default when omitted), `mars-instruct`, and `mars-flash` are deprecated. |
| `user_instructions` | Adds style, tone, pronunciation, or delivery guidance for the request. Supported with `mars-x-instruct` (and deprecated `mars-instruct`). |
| `output_configuration` | Output settings such as audio `format`, `duration`, and `apply_enhancement`. |
| `voice_settings` | Voice behavior controls such as `enhance_reference_audio_quality`, `maintain_source_accent`, and `apply_ref_loudness_norm`. |
| `inference_options` | Advanced generation controls (`stability`, `temperature`, `inference_steps`, `speaker_similarity`, etc.) for supported models. |
| `enhance_named_entities_pronunciation` | Improves pronunciation for names and other named entities when supported. |

```javascript
const response = await client.textToSpeech.tts({
  text: "Great to meet you! Welcome to Camb AI.",
  voice_id: 20303,
  language: CambApi.CreateStreamTtsRequestPayload.Language.EnUs,
  speech_model: CambApi.CreateStreamTtsRequestPayload.SpeechModel.MarsXInstruct,
  user_instructions: "Speak warmly and with enthusiasm.",
  output_configuration: {
    format: "wav",
  },
});
```

#### TTS request options

`client.textToSpeech.tts(...)` accepts the core request fields plus optional controls for model behavior and output format:

| Option | Description |
| :--- | :--- |
| `text` | Text to synthesize. For `mars-instruct`, you can include inline emotion or pacing tags. |
| `language` | Locale such as `CambApi.CreateStreamTtsRequestPayload.Language.EnUs`. |
| `voice_id` | Voice profile ID from `client.voiceCloning.listVoices()`. |
| `speech_model` | Model to use, such as `Mars81FlashBeta`, `MarsPro`, or `MarsInstruct`. |
| `user_instructions` | Adds style, tone, pronunciation, or delivery guidance for the request. Available only with `MarsInstruct`. |
| `output_configuration` | Output settings such as `{ format: "wav" }`. |
| `voice_settings` | Voice behavior controls such as speaking rate, reference enhancement, or accent preservation. |
| `inference_options` | Advanced generation controls for supported models. |
| `enhance_named_entities_pronunciation` | Improves pronunciation for names and other named entities when supported. |

```javascript
const response = await client.textToSpeech.tts({
  text: "[warm, friendly] Great to meet you!",
  voice_id: 147320,
  language: CambApi.CreateStreamTtsRequestPayload.Language.EnUs,
  speech_model: CambApi.CreateStreamTtsRequestPayload.SpeechModel.MarsInstruct,
  user_instructions: "Speak warmly and with enthusiasm.",
  output_configuration: { format: "wav" },
});
```

#### a) Get Audio and Save to File

```javascript
import { CambClient, CambApi, saveStreamToFile } from "@camb-ai/sdk";

// Initialize client (ensure API key is set)
const client = new CambClient({ apiKey: "YOUR_CAMB_API_KEY" });

const response = await client.textToSpeech.tts({
  text: "Hello from Camb AI! This is a test of our Text-to-Speech API.",
  voice_id: 20303, // Example voice ID, get from client.voiceCloning.listVoices()
  language: CambApi.CreateStreamTtsRequestPayload.Language.EnUs,
  speech_model:
    CambApi.CreateStreamTtsRequestPayload.SpeechModel.Mars81Flash, // options: mars-x-instruct, mars-8.1-flash, mars-8.1-pro
  output_configuration: {
    format: "wav",
  },
});

await saveStreamToFile(response, "tts_output.wav");
console.log("Success! Audio saved to tts_output.wav");
```

#### b) Using MARS 8.1 Flash (Low Latency)

For applications requiring fast, low-latency responses, use `mars-8.1-flash` (48 kHz, 314 locales). Legacy `mars-flash` is deprecated in favor of `mars-8.1-flash`.

```javascript
const response = await client.textToSpeech.tts({
  text: "Hey! I can respond much faster.",
  language: CambApi.CreateStreamTtsRequestPayload.Language.EnUs,
  speech_model:
    CambApi.CreateStreamTtsRequestPayload.SpeechModel.Mars81Flash,
  voice_id: 20303,
  output_configuration: {
    format: "wav",
  },
});

await saveStreamToFile(response, "fast_output.wav");
```

#### c) List Available Voices

You can list available voices to find a voice_id that suits your needs:

```javascript
const voices = await client.voiceCloning.listVoices();
console.log(`Found ${voices.length} voices:`);

for (const voice of voices.slice(0, 5)) {
  // Print first 5 as an example
  console.log(
    `  - ID: ${voice.id}, Name: ${voice.voice_name}, Gender: ${voice.gender}, Language: ${voice.language}`,
  );
}
```

### 2. End-to-End Dubbing

Dub videos into different languages with voice cloning and translation capabilities. Optionally pass `speech_model` to select a specific TTS model (supported in both agentic and standard modes).

#### Agentic dubbing

Pass `mode: "agentic"` to let the dubbing agent translate, voice, review its takes
and render. `prompt` adds direction without replacing the target language, and
optional `speech_model` selects the synthesis model:

```javascript
const created = await client.dub.endToEndDubbing({
  video_url: "your_accessible_video_url",
  source_language: CambApi.Languages.EN_US,
  target_languages: [54],
  mode: "agentic",
  prompt: "Keep the tone formal. Preserve names.",
  // Optional: speech_model: CambApi.CreateStreamTtsRequestPayload.SpeechModel.Mars81Pro,
});
```

Provide `target_language` or `target_languages`; the API returns HTTP 400 if both
are missing in agentic mode. All other existing options keep their meaning.
Omitting `mode` or passing `"standard"` keeps the existing pipeline. `prompt` is
ignored in standard mode. Omitted `mode`, `prompt`, and `speech_model` are not sent.

The response still contains `task_id`, with an `agent_` prefix for agentic work.
Poll `client.dub.getEndToEndDubbingStatus({ task_id: created.task_id })` until
`SUCCESS` or `ERROR`. Agentic dubs can take minutes even for short clips. `run_id`
appears after run creation; fetch `client.dub.getDubbedRunInfo({ run_id: status.run_id })`
only on success. An error's `message` can be an object containing `side`, `detail`
and `agent` status, rather than a string. See
[agentic-dubbing.js](examples/agentic-dubbing.js) for the complete create, poll and
result flow.

#### Standard dubbing

```javascript
import { CambClient, CambApi } from "@camb-ai/sdk";

const client = new CambClient({ apiKey: "YOUR_CAMB_API_KEY" });

const response = await client.dub.endToEndDubbing({
  video_url: "your_accessible_video_url",
  source_language: CambApi.Languages.EN_US, // Check client.languages.getSourceLanguages()
  target_language: CambApi.Languages.HI_IN, // Example target language
  transcription_mode: "fast", // fast (default) or slow for a more thorough transcription pass
  // Optional: speech_model: CambApi.CreateStreamTtsRequestPayload.SpeechModel.Mars81Flash,
});

const taskId = response.task_id;
console.log(`Dub Task created with ID: ${taskId}`);

while (true) {
  const statusResponse = await client.dub.getEndToEndDubbingStatus({ task_id: taskId });
  console.log(`Current Status: ${statusResponse.status}`);

  if (statusResponse.status === "SUCCESS") {
    const dubbedRunInfo = await client.dub.getDubbedRunInfo({
      run_id: statusResponse.run_id,
    });
    console.log(`Dubbed Audio URL: ${dubbedRunInfo.audio_url}`);
    console.log(`Transcript: ${dubbedRunInfo.transcript}`);
    console.log(`Dubbed Video URL: ${dubbedRunInfo.video_url}`);
    break;
  }

  await new Promise((resolve) => setTimeout(resolve, 5000));
}
```

#### Use your own SRT transcript or translation

Read SRT files as UTF-8 and pass their contents when creating a dub:

```typescript
import { readFile } from "node:fs/promises";
import { CambClient, CambApi } from "@camb-ai/sdk";

const client = new CambClient({ apiKey: process.env.CAMB_API_KEY });
const sourceTranscript: CambApi.DubSRTInput = {
  content: await readFile("original.srt", "utf-8"),
};
const spanishTranslation: CambApi.DubTargetSRTInput = {
  language: CambApi.Languages.ES_ES,
  content: await readFile("spanish.srt", "utf-8"),
};

try {
  const response = await client.dub.endToEndDubbing({
    video_url: "https://example.com/your-video.mp4",
    source_language: CambApi.Languages.EN_US,
    target_languages: [CambApi.Languages.ES_ES],
    source_transcript: sourceTranscript,
    target_transcripts: [spanishTranslation],
  });
  console.log(`Dub task: ${response.task_id}`);
  // Poll and retrieve output using the example above.
} catch (error) {
  if (error instanceof CambApi.UnprocessableEntityError) {
    console.error("Invalid dubbing input:", error.body);
  }
  throw error;
}
```

Inline object literals also work. `format` defaults to `"srt"`; send text, not
a filename, URL, base64 string, or segment array. In a browser, use `await file.text()`
to read a selected SRT file instead of `node:fs/promises`.

Both fields are optional: supply the original transcript, translations, both, or
neither. Targets without a supplied translation use automatic translation.
Use one target script per language and include that language in `target_languages`.
The same inputs work with `.withRawResponse()`.

The API validates SRT parsing and requires at least one cue. Limits are 2 MiB
UTF-8 per script, 10 MiB combined, and 100 target scripts. Overlapping and
out-of-order cues are allowed; the SDK adds no cue-level validation. Invalid
inputs return HTTP 422 as `CambApi.UnprocessableEntityError`, with field details
in its `body`. These arguments require backend custom-SRT support.

### 3. Text-to-Voice (Generative Voice)

Create completely new and unique voices from a textual description of the desired voice characteristics.

```javascript
import { CambClient } from "@camb-ai/sdk";

const client = new CambClient({ apiKey: "YOUR_CAMB_API_KEY" });

try {
  console.log("Generating a new voice and speech...");
  // Returns 3 sample URLs
  const result = await client.textToVoice.createTextToVoice({
    text: "Crafting a truly unique and captivating voice that carries a subtle air of mystery, depth, and gentle warmth.",
    voice_description:
      "A smooth, rich baritone voice layered with a soft echo, ideal for immersive storytelling and emotional depth.",
  });
  console.log(result);
} catch (error) {
  console.error(`Exception when calling textToVoice: ${error}`);
}
```

### 4. Text-to-Audio (Sound Generation)

Generate sound effects or ambient audio from a descriptive prompt.

```javascript
import { CambClient, saveStreamToFile } from "@camb-ai/sdk";

const client = new CambClient({ apiKey: "YOUR_CAMB_API_KEY" });

const response = await client.textToAudio.createTextToAudio({
  prompt: "A gentle breeze rustling through autumn leaves in a quiet forest.",
  duration: 10,
  audio_type: "sound",
});

const taskId = response.task_id;
if (taskId) {
  while (true) {
    const status = await client.textToAudio.getTextToAudioStatus({
      task_id: taskId,
    });
    console.log(`Status: ${status.status}`);

    if (status.status === "SUCCESS") {
      const result = await client.textToAudio.getTextToAudioResult({
        run_id: status.run_id,
      });
      await saveStreamToFile(result, "sound_effect.mp3");
      console.log("Success! Sound effect saved to sound_effect.mp3");
      break;
    }

    await new Promise((resolve) => setTimeout(resolve, 2000));
  }
}
```

### 5. Transcription & Subtitles

Use transcription when you need a source-language transcript. Use subtitles
when you also need translated subtitle output. Subtitle create requires a
publicly accessible `media_url` (JSON body; file upload is not supported).
Both support formatted TXT, SRT, and VTT exports.

```javascript
const transcription = await client.transcription.createTranscription({
  language: CambApi.Languages.EN_US,
  media_url: "your_accessible_media_url",
  formatting_options: {
    max_segment_duration_in_seconds: 7,
    min_segment_duration_in_seconds: 1,
    max_characters_in_segment: 42,
  },
});

const transcript = await client.transcription.getTranscriptionResult({
  run_id: 123,
  format_type: CambApi.TranscriptFileFormat.Srt,
  data_type: CambApi.TranscriptDataType.RawData,
});

const subtitleTask = await client.subtitles.createSubtitle({
  source_language: CambApi.Languages.EN_US,
  target_languages: [CambApi.Languages.ES_ES],
  media_url: "your_accessible_media_url",
});

const subtitles = await client.subtitles.getSubtitleResultForLanguage({
  run_id: 123,
  language: CambApi.Languages.ES_ES,
  format_type: CambApi.TranscriptFileFormat.Vtt,
  data_type: CambApi.TranscriptDataType.RawData,
});
```

See [`examples/transcription.js`](examples/transcription.js) and
[`examples/subtitles.js`](examples/subtitles.js) for complete polling examples.

### 6. Live Transcription (Streaming WebSocket)

Stream audio over a single WebSocket and receive cumulative interim
transcripts, word-level timing, and typed events. The session ships a
microphone helper for both browser (`AudioWorklet`) and Node
(`node-record-lpcm16`) environments, and the same `on(event)` dispatcher
as the Python SDK.

```typescript
import { CambClient, Microphone, ServerMessageType, bindTranscriptPrinter } from "@camb-ai/sdk";

const client = new CambClient({ apiKey: process.env.CAMB_API_KEY });

const session = await client.liveTranscription.connect({
  model: "boli-v5",
  language: "en-us",
  sampleRate: 16000,
});

session.on(ServerMessageType.Ready, () => console.log("Ready"));

const printer = bindTranscriptPrinter(session);

session.on(ServerMessageType.Closed, (info) => {
  printer.newline();
  console.log(`Closed: code=${info.code} reason=${info.reason}`);
});

await session.waitUntilReady();

// Node:
const mic = Microphone.fromNode({ sampleRate: 16000 });
await mic.start();
await session.pipe(mic);

// Browser:
// const mic = await Microphone.fromBrowser({ sampleRate: 16000 });
// await mic.start();
// await session.pipe(mic);
```

Optional peer deps:

```bash
# Node header-based auth on the WebSocket upgrade
npm install ws

# Node microphone capture (requires the host `sox` binary)
npm install node-record-lpcm16
```

Prefer streaming a file (no audio device dependency)? See
[`examples/live-transcription-file.js`](examples/live-transcription-file.js).
For the full event catalog (`Ready`, `Results`, `Final`, `Error`,
`Closed`), configuration options, and extensibility notes, see the
[Live Transcription tutorial](https://docs.camb.ai/tutorials/live-transcription-with-sdk)
and [SDK guide](https://docs.camb.ai/sdk-guides/live-transcription).

### 7. Realtime Speech-to-Speech Translation (Streaming WebSocket)

Speak (or stream a file) in one language and receive the translation as live
text and synthesized speech over a single WebSocket. Audio is PCM16 mono at
24 kHz in both directions.

```typescript
import { CambClient, Microphone, RealtimeServerEventType } from "@camb-ai/sdk";

const client = new CambClient({ apiKey: process.env.CAMB_API_KEY });

const session = await client.realtime.connect({
  sourceLanguage: "en-us",
  targetLanguage: "de-de",
});

session.on(RealtimeServerEventType.TextDone, (event) =>
  console.log(`[translation] ${event.text}`),
);

session.on(RealtimeServerEventType.AudioDelta, (event) => {
  // event.data is raw PCM16 mono 24 kHz — play it through your speakers
});

await session.waitUntilReady();

const mic = Microphone.fromNode({ sampleRate: 24000 });
await mic.start();
await session.stream(mic);
```

#### Detecting the source language automatically

In `slow` mode, pass `sourceLanguage: "auto"` and the server detects what the speaker is saying,
reporting each change as a `SourceLanguageChanged` event. The target language may be omitted (the
session then transcribes without translating) and changed at any time:

```typescript
const session = await client.realtime.connect({ mode: RealtimeMode.Slow, sourceLanguage: "auto" });

session.on(RealtimeServerEventType.SourceLanguageChanged, (event) =>
  console.log(`now speaking ${event.language}`),
);

await session.updateLanguages({ targetLanguage: "de-de" });
```

For a call, open both directions as a pair. Each session detects its own source language and the
pair sets it as the other session's target, so each side hears the other in its own language:

```typescript
const pair = await client.realtime.connectSessionPair({ mode: RealtimeMode.Slow });
await pair.waitUntilReady();
await Promise.all([
  pair.localSpeakerSession.stream(microphone),
  pair.otherPartySession.stream(callAudio),
]);
```

The local speaker's session only switches language after sustained speech, so the other party heard
through your loudspeakers cannot switch it. When it hears its own target language for a while, it
sends `SourceLanguageSwitchConfirmationRequested` instead of switching; confirm with
`updateLanguages({ sourceLanguage: event.language })`, or ignore it.

Runnable examples:
[`examples/realtime-translation-microphone.js`](examples/realtime-translation-microphone.js)
(mic in, translated speech out) and
[`examples/realtime-translation-file.js`](examples/realtime-translation-file.js)
(WAV in, translated WAV out — no audio device needed). For the full event
list and configuration, see the
[Realtime Speech Translation tutorial](https://docs.camb.ai/tutorials/realtime-translation-with-sdk)
and the [WebSocket API reference](https://docs.camb.ai/api-reference/websockets/realtime).

### 8. Image Translation

Localize images and PDFs into any language, then fine-tune individual text regions.

```javascript
const created = await client.imageTranslation.createImageTranslation({
  source_language: CambApi.Languages.EN_US,
  target_languages: [CambApi.Languages.ES_ES, CambApi.Languages.FR_FR],
  media_url: "https://example.com/poster.png",
});

while (true) {
  const status = await client.imageTranslation.getImageTranslationStatus({
    task_id: created.task_id,
  });
  if (status.status === "SUCCESS") break;
  await new Promise((resolve) => setTimeout(resolve, 5000));
}

const project = await client.imageTranslation.getImageTranslationProject({
  run_id: created.run_id,
});
const result = await client.imageTranslation.getImageTranslationResult({
  run_id: created.run_id,
});
console.log(result.download_url);
```

After fine-tuning a region, export and download the updated images.

```javascript
const ft = await client.imageTranslation.fineTuneImageTranslation({
  run_id: created.run_id,
  target_language_id: CambApi.Languages.ES_ES,
  region_id: project.pages[0].regions[0].region_id,
  prompt: "Use a bolder font and make the text color more vibrant",
});
const exported = await client.imageTranslation.exportImageTranslation({
  run_id: created.run_id,
});
const updated = await client.imageTranslation.getImageTranslationResult({
  run_id: created.run_id,
});
console.log(updated.download_url);
```

Pass `export_format: "PDF"` on create or export for a ZIP of per-language PDFs.
Omit it, or pass `"ZIP"`, for the default ZIP of page images.

```javascript
const exported = await client.imageTranslation.exportImageTranslation({
  run_id: created.run_id,
  export_format: "PDF",
});
```

See [`examples/image-translation.js`](examples/image-translation.js) for a complete example.

### 9. Video Personalization

Re-tell a video for a specific audience: the same facts, speakers and timing, phrased for the people you name in the prompt.

```javascript
const created = await client.personalize.createVideo({
  video_url: "https://example.com/explainer.mp4",
  prompt: "Explain this to ten-year-olds",
});

let status;
while (true) {
  status = await client.personalize.getStatus({ task_id: created.task_id });
  if (status.status === "SUCCESS") break;
  await new Promise((resolve) => setTimeout(resolve, 10000));
}

const result = await client.personalize.getResult({ run_id: status.run_id });
console.log(result.video_url);

const share = await client.personalize.shareVideo({ run_id: status.run_id });
console.log(share.share_url);

const { runs } = await client.personalize.listRuns({ limit: 20 });
for (const run of runs) console.log(run.run_id, run.status, run.progress_pct, run.title);
```

See [`examples/personalize-video.js`](examples/personalize-video.js) for a complete example.

## ⚙️ Advanced Usage & Other Features

The Camb AI SDK offers a wide range of capabilities beyond these examples, including:

- Voice Cloning
- Translated TTS
- Audio Dubbing
- [Transcription](https://docs.camb.ai/tutorials/transcription-with-sdk) & [Subtitles](https://docs.camb.ai/tutorials/subtitles-with-sdk) (async file/URL jobs with TXT, SRT, and VTT exports — see Example 5 above)
- Image Translation (async file/URL jobs)
- Live Transcription (streaming WebSocket — see Example 6 above)
- Realtime Speech-to-Speech Translation (streaming WebSocket — see Example 7 above)
- And more!

Please refer to the [Official Camb AI API Documentation](https://docs.camb.ai) for a comprehensive list of features and advanced usage patterns.

## 📚 TypeScript Support

This SDK is written in TypeScript and includes full type definitions. You can use it in TypeScript projects with full IntelliSense support:

```typescript
import { CambClient, CambApi } from "@camb-ai/sdk";

const client = new CambClient({ apiKey: "YOUR_CAMB_API_KEY" });

// Full type safety
const response: AsyncIterable<Uint8Array> = await client.textToSpeech.tts({
  text: "Hello world",
  language: CambApi.CreateStreamTtsRequestPayload.Language.EnUs,
  speech_model:
    CambApi.CreateStreamTtsRequestPayload.SpeechModel.Mars81Flash,
  voice_id: 20303,
});
```

## 📖 Examples

Check out the `examples/` directory for complete, runnable examples:

- `basic-tts.js` - Basic text-to-speech example
- `dubbing.js` - Video dubbing workflow
- `agentic-dubbing.js` - Prompt-directed agentic dubbing workflow
- `text-to-audio.js` - Sound generation example
- `transcription.js` - Async transcription with formatting options and TXT/SRT/VTT exports
- `subtitles.js` - Subtitle job creation, polling, and language-specific TXT/SRT/VTT exports
- `live-transcription-microphone.js` - Stream microphone audio over the WebSocket (uses `node-record-lpcm16`)
- `live-transcription-file.js` - Stream a local WAV at real-time pace (no audio device required)
- `realtime-translation-microphone.js` - Stream microphone audio for realtime speech-to-speech translation
- `realtime-translation-file.js` - Stream a local WAV for realtime speech-to-speech translation (no audio device required)
- `image-translation.js` - Translate an image, fine-tune a region, and download the results
- `personalize-video.js` - Personalize a video for an audience and download the result
- `baseten-provider.js` - Using custom hosting providers

## Custom Hosting Providers (Baseten, Vertex)

### Baseten

To deploy the model, go to the Baseten deployment page: <https://app.baseten.co/deploy/mars8-flash> and deploy, then perform setup like below:

```javascript
import { CambClient, CambApi, saveStreamToFile } from "@camb-ai/sdk";
import * as fs from "fs";

// Initialize client with Baseten provider
const client = new CambClient({
  apiKey: process.env.CAMB_API_KEY,
  ttsProvider: "baseten",
  providerParams: {
    api_key: process.env.BASETEN_API_KEY,
    mars_pro_url: process.env.BASETEN_URL,
  },
});

async function main() {
  try {
    // Read reference audio file (you need to provide this)
    const referenceAudioPath =
      process.env.REFERENCE_AUDIO_PATH || "reference.wav";

    if (!fs.existsSync(referenceAudioPath)) {
      console.error(`Reference audio file not found: ${referenceAudioPath}`);
      console.log(
        "Please provide a reference audio file or set REFERENCE_AUDIO_PATH environment variable",
      );
      return;
    }

    const referenceAudio = fs
      .readFileSync(referenceAudioPath)
      .toString("base64");

    console.log("Generating speech with Baseten provider...");
    const requestPayload = {
      text: "Hello World and my dear friends",
      language: CambApi.CreateStreamTtsRequestPayload.Language.EnUs,
      speech_model:
        CambApi.CreateStreamTtsRequestPayload.SpeechModel.Mars81Flash,
      voice_id: 1, // Required but ignored when using custom hosting provider
      additional_body_parameters: {
        reference_audio: referenceAudio,
        reference_language: CambApi.CreateStreamTtsRequestPayload.Language.EnUs, // required
      },
    };

    const response = await client.textToSpeech.tts(requestPayload);

    const outputFile = "baseten_output.wav";
    await saveStreamToFile(response, outputFile);
    console.log(
      `✓ Audio generated with Baseten provider and saved to ${outputFile}`,
    );
  } catch (error) {
    console.error("Error:", error.message);
    if (error.body) {
      console.error("Details:", error.body);
    }
  }
}

main();
```

## 🔗 Links

- [Documentation](https://docs.camb.ai)
- [GitHub Repository](https://github.com/Camb-ai/cambai-typescript-sdk)
- [Python SDK](https://github.com/Camb-ai/cambai-python-sdk)

## License

This project is licensed under the MIT License - see the LICENSE file for details.
